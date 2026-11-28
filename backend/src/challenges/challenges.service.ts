import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChallengeDifficulty } from '@prisma/client';

@Injectable()
export class ChallengesService {
  private aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';

  constructor(private prisma: PrismaService) {}

  async findAll(skillSlug?: string) {
    return this.prisma.challenge.findMany({
      where: {
        isPublished: true,
        ...(skillSlug && { skill: { slug: skillSlug } }),
      },
      include: {
        skill: true,
        versions: {
          take: 1,
          orderBy: { version: 'desc' },
          select: {
            version: true,
            rubric: true,
            testCases: {
              where: { isHidden: false },
              select: { id: true, input: true, expected: true, isHidden: true },
            },
          },
        },
      },
    });
  }

  async findBySlug(slug: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { slug },
      include: {
        skill: true,
        versions: {
          take: 1,
          orderBy: { version: 'desc' },
          include: {
            testCases: {
              where: { isHidden: false }, // only expose public test cases to candidates
            },
          },
        },
      },
    });

    if (!challenge) {
      throw new NotFoundException(`Challenge with slug ${slug} not found`);
    }

    return challenge;
  }

  async generateAiChallenge(skillId: string, difficulty: string) {
    const skill = await this.prisma.skill.findUnique({ where: { id: skillId } });
    if (!skill) throw new NotFoundException('Skill not found');

    try {
      const response = await fetch(`${this.aiServiceUrl}/challenges/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill_name: skill.name,
          difficulty: difficulty || 'INTERMEDIATE',
        }),
      });

      if (!response.ok) throw new Error('AI challenge generation failed');
      const data = await response.json();

      // Create draft challenge in database
      const challenge = await this.prisma.challenge.create({
        data: {
          title: data.title,
          slug: `${data.slug}-${Date.now()}`,
          skillId: skill.id,
          difficulty: difficulty as ChallengeDifficulty,
          description: data.description,
          templateCode: data.starter_code,
          isPublished: false, // requires review before publication
          versions: {
            create: {
              version: 1,
              rubric: data.rubric,
              testCases: {
                create: data.test_cases.map((tc: any) => ({
                  input: tc.input,
                  expected: tc.expected,
                  isHidden: tc.is_hidden,
                })),
              },
            },
          },
        },
        include: {
          versions: { include: { testCases: true } },
        },
      });

      return challenge;
    } catch (err: any) {
      throw new InternalServerErrorException(`AI challenge generation failed: ${err.message}`);
    }
  }

  async publishChallenge(challengeId: string) {
    return this.prisma.challenge.update({
      where: { id: challengeId },
      data: { isPublished: true },
    });
  }
}
