import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EvidenceSourceType } from '@prisma/client';

@Injectable()
export class VivaService {
  private aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';

  constructor(private prisma: PrismaService) {}

  async getQuestions(userId: string, skillSlug: string) {
    const skill = await this.prisma.skill.findUnique({
      where: { slug: skillSlug },
    });

    if (!skill) throw new NotFoundException('Skill not found');

    try {
      const response = await fetch(`${this.aiServiceUrl}/viva/generate-questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill_name: skill.name,
          difficulty: 'ADVANCED',
          project_context: `${skill.name} Core Implementation`,
        }),
      });

      if (!response.ok) throw new Error('Viva question synthesis failed');
      return await response.json();
    } catch (err: any) {
      throw new InternalServerErrorException(`Viva service error: ${err.message}`);
    }
  }

  async submitAnswers(userId: string, skillSlug: string, answers: { questionId: string; candidateAnswer: string }[]) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
    });

    if (!candidate) throw new NotFoundException('Candidate not found');

    const skill = await this.prisma.skill.findUnique({
      where: { slug: skillSlug },
    });

    if (!skill) throw new NotFoundException('Skill not found');

    try {
      const response = await fetch(`${this.aiServiceUrl}/viva/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill_name: skill.name,
          project_context: `${skill.name} Architecture`,
          answers: answers.map((a) => ({
            question_id: a.questionId,
            candidate_answer: a.candidateAnswer,
          })),
        }),
      });

      if (!response.ok) throw new Error('Viva evaluation failed');
      const evalData = await response.json();

      // Record verified SkillEvidence (AI_VIVA weight: 25%)
      await this.prisma.skillEvidence.create({
        data: {
          candidateId: candidate.id,
          skillId: skill.id,
          sourceType: EvidenceSourceType.AI_VIVA,
          score: evalData.overall_viva_score,
          weight: 0.25,
          qualityRating: evalData.confidence,
          explanationJson: {
            rubric: evalData.rubric_breakdown,
            notes: evalData.feedback_notes,
            validity: evalData.evidence_validity,
          },
        },
      });

      // Update candidate's SkillProfile confidence
      const profile = await this.prisma.skillProfile.findUnique({
        where: {
          candidateId_skillId: {
            candidateId: candidate.id,
            skillId: skill.id,
          },
        },
      });

      if (profile) {
        await this.prisma.skillProfile.update({
          where: { id: profile.id },
          data: {
            proficiencyScore: Math.round(((profile.proficiencyScore * 0.75) + (evalData.overall_viva_score * 0.25)) * 10) / 10,
            confidenceScore: Math.min(0.99, profile.confidenceScore + 0.08), // Viva significantly increases measurement certainty
            evidenceCount: profile.evidenceCount + 1,
            lastAssessedAt: new Date(),
          },
        });
      }

      return evalData;
    } catch (err: any) {
      throw new InternalServerErrorException(`Viva evaluation error: ${err.message}`);
    }
  }
}
