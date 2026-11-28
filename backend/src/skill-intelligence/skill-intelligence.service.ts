import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface TargetRoleBenchmark {
  title: string;
  requiredSkills: {
    name: string;
    slug: string;
    benchmarkScore: number;
    importance: 'MANDATORY' | 'RECOMMENDED';
    weight: number;
  }[];
}

const ROLE_BENCHMARKS: Record<string, TargetRoleBenchmark> = {
  'distributed-systems-architect': {
    title: 'Distributed Systems Architect',
    requiredSkills: [
      { name: 'Distributed Systems & Consensus', slug: 'distributed-systems', benchmarkScore: 85, importance: 'MANDATORY', weight: 1.5 },
      { name: 'Algorithms & Data Structures', slug: 'algorithms-data-structures', benchmarkScore: 80, importance: 'MANDATORY', weight: 1.2 },
      { name: 'Python Core & Concurrency', slug: 'python', benchmarkScore: 80, importance: 'RECOMMENDED', weight: 1.0 },
      { name: 'Web Security & Cryptography', slug: 'web-security-cryptography', benchmarkScore: 75, importance: 'RECOMMENDED', weight: 0.8 },
    ],
  },
  'staff-software-engineer': {
    title: 'Staff Full Stack Software Engineer',
    requiredSkills: [
      { name: 'Algorithms & Data Structures', slug: 'algorithms-data-structures', benchmarkScore: 85, importance: 'MANDATORY', weight: 1.4 },
      { name: 'TypeScript & Type-Level Design', slug: 'typescript', benchmarkScore: 85, importance: 'MANDATORY', weight: 1.3 },
      { name: 'Python Core & Concurrency', slug: 'python', benchmarkScore: 80, importance: 'RECOMMENDED', weight: 1.0 },
      { name: 'Distributed Systems & Consensus', slug: 'distributed-systems', benchmarkScore: 75, importance: 'RECOMMENDED', weight: 1.0 },
    ],
  },
};

@Injectable()
export class SkillIntelligenceService {
  private aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';

  constructor(private prisma: PrismaService) {}

  async getProfileIntelligence(userId: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
      include: {
        skillProfiles: {
          include: {
            skill: true,
            history: { orderBy: { recordedAt: 'desc' }, take: 5 },
          },
        },
        evidences: {
          include: { skill: true },
          orderBy: { createdAt: 'desc' },
        },
        credentials: { where: { status: 'ISSUED' } },
      },
    });

    if (!candidate) throw new NotFoundException('Candidate not found');

    const skillBreakdowns = candidate.skillProfiles.map((sp) => {
      const relatedEvidences = candidate.evidences.filter((e) => e.skillId === sp.skillId);
      const sourceDistribution: Record<string, number> = {};
      relatedEvidences.forEach((ev) => {
        sourceDistribution[ev.sourceType] = (sourceDistribution[ev.sourceType] || 0) + 1;
      });

      return {
        skillId: sp.skill.id,
        skillName: sp.skill.name,
        skillSlug: sp.skill.slug,
        category: sp.skill.category,
        proficiencyScore: sp.proficiencyScore,
        confidenceScore: sp.confidenceScore,
        evidenceCount: sp.evidenceCount,
        lastAssessedAt: sp.lastAssessedAt,
        historicalTrend: sp.historicalTrend,
        sourceDistribution,
        recentEvidence: relatedEvidences.slice(0, 3).map((e) => ({
          id: e.id,
          sourceType: e.sourceType,
          score: e.score,
          qualityRating: e.qualityRating,
          recencyDate: e.recencyDate,
          explanation: e.explanationJson,
        })),
      };
    });

    const avgScore = skillBreakdowns.length > 0
      ? skillBreakdowns.reduce((acc, s) => acc + s.proficiencyScore, 0) / skillBreakdowns.length
      : 0;
    const avgConfidence = skillBreakdowns.length > 0
      ? skillBreakdowns.reduce((acc, s) => acc + s.confidenceScore, 0) / skillBreakdowns.length
      : 0;

    return {
      candidateId: candidate.id,
      headline: candidate.headline,
      overallProficiency: Math.round(avgScore * 10) / 10,
      overallConfidence: Math.round(avgConfidence * 100) / 100,
      skills: skillBreakdowns,
      credentialsCount: candidate.credentials.length,
    };
  }

  async recalculateSkillESIE(userId: string, skillSlug: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
    });
    if (!candidate) throw new NotFoundException('Candidate not found');

    const skill = await this.prisma.skill.findUnique({ where: { slug: skillSlug } });
    if (!skill) throw new NotFoundException('Skill not found');

    const evidences = await this.prisma.skillEvidence.findMany({
      where: { candidateId: candidate.id, skillId: skill.id },
    });

    const now = Date.now();
    const payloadEvidences = evidences.map((ev) => {
      const daysAgo = Math.max(0, (now - new Date(ev.recencyDate).getTime()) / (1000 * 60 * 60 * 24));
      return {
        source_type: ev.sourceType,
        score: ev.score,
        weight: ev.weight,
        quality_rating: ev.qualityRating,
        days_ago: daysAgo,
      };
    });

    try {
      const response = await fetch(`${this.aiServiceUrl}/esie/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill_slug: skillSlug,
          evidences: payloadEvidences,
        }),
      });

      if (!response.ok) throw new Error('ESIE calculation failed');
      const esieResult = await response.json();

      // Update skill profile
      const updatedProfile = await this.prisma.skillProfile.upsert({
        where: { candidateId_skillId: { candidateId: candidate.id, skillId: skill.id } },
        update: {
          proficiencyScore: esieResult.proficiency_score,
          confidenceScore: esieResult.confidence_score,
          evidenceCount: esieResult.evidence_count,
          lastAssessedAt: new Date(),
        },
        create: {
          candidateId: candidate.id,
          skillId: skill.id,
          proficiencyScore: esieResult.proficiency_score,
          confidenceScore: esieResult.confidence_score,
          evidenceCount: esieResult.evidence_count,
          lastAssessedAt: new Date(),
        },
      });

      // Log assessment history
      await this.prisma.skillAssessmentHistory.create({
        data: {
          profileId: updatedProfile.id,
          scoreBefore: updatedProfile.proficiencyScore,
          scoreAfter: esieResult.proficiency_score,
          reason: `ESIE multi-source recalculation across ${esieResult.evidence_count} evidence records.`,
        },
      });

      return {
        skill: skill.name,
        result: esieResult,
        updatedProfile,
      };
    } catch (err: any) {
      throw new InternalServerErrorException(`ESIE recalculation error: ${err.message}`);
    }
  }

  async analyzeSkillGap(userId: string, roleKey: string = 'distributed-systems-architect') {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
      include: {
        skillProfiles: { include: { skill: true } },
        evidences: true,
      },
    });

    if (!candidate) throw new NotFoundException('Candidate not found');

    const benchmark = ROLE_BENCHMARKS[roleKey] || ROLE_BENCHMARKS['distributed-systems-architect'];
    const gapAnalysis = benchmark.requiredSkills.map((req) => {
      const verified = candidate.skillProfiles.find(
        (sp) => sp.skill.slug === req.slug || sp.skill.name.toLowerCase().includes(req.name.toLowerCase())
      );

      const currentScore = verified ? verified.proficiencyScore : 0;
      const currentConfidence = verified ? verified.confidenceScore : 0;
      const gap = Math.max(0, req.benchmarkScore - currentScore);
      const isFulfilled = currentScore >= req.benchmarkScore && currentConfidence >= 0.80;

      // Identify missing evidence channels
      const missingEvidenceTypes: string[] = [];
      if (verified) {
        const skillEvidences = candidate.evidences.filter((e) => e.skillId === verified.skillId);
        const hasAssessment = skillEvidences.some((e) => e.sourceType === 'CODING_ASSESSMENT');
        const hasProject = skillEvidences.some((e) => e.sourceType === 'PROJECT_EVALUATION');
        const hasViva = skillEvidences.some((e) => e.sourceType === 'AI_VIVA');

        if (!hasAssessment) missingEvidenceTypes.push('Coding Assessment');
        if (!hasProject) missingEvidenceTypes.push('GitHub Project Code');
        if (!hasViva) missingEvidenceTypes.push('Technical AI Viva');
      } else {
        missingEvidenceTypes.push('Full Multi-Source Verification Needed');
      }

      return {
        skillName: req.name,
        slug: req.slug,
        benchmarkScore: req.benchmarkScore,
        currentScore,
        currentConfidence,
        gap,
        isFulfilled,
        importance: req.importance,
        missingEvidenceTypes,
      };
    });

    // Roadmap milestones
    const roadmapMilestones = gapAnalysis
      .filter((g) => !g.isFulfilled)
      .map((g, idx) => ({
        step: idx + 1,
        title: `Verify ${g.skillName}`,
        action: g.missingEvidenceTypes.includes('Technical AI Viva')
          ? `Complete AI Technical Viva for ${g.skillName} to increase confidence from ${Math.round(g.currentConfidence * 100)}% to 90%+`
          : `Complete advanced challenge for ${g.skillName} to bridge ${Math.round(g.gap)}% score gap`,
        link: `/skills/${g.slug}`,
      }));

    return {
      targetRole: benchmark.title,
      overallReadiness: Math.round(
        (gapAnalysis.filter((g) => g.isFulfilled).length / Math.max(1, gapAnalysis.length)) * 100
      ),
      competencies: gapAnalysis,
      roadmap: roadmapMilestones,
    };
  }
}
