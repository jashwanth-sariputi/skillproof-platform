import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateCandidateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class CandidatesService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const profile = await this.prisma.candidateProfile.findUnique({
      where: { userId },
      include: {
        user: { select: { id: true, email: true, firstName: true, lastName: true, avatarUrl: true } },
        skillProfiles: {
          include: { skill: true },
          orderBy: { proficiencyScore: 'desc' },
        },
        credentials: {
          where: { status: 'ISSUED' },
          orderBy: { issuedAt: 'desc' },
        },
        repositories: true,
        submissions: {
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: { challenge: true, executionResult: true },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException('Candidate profile not found');
    }

    return profile;
  }

  async updateProfile(userId: string, dto: UpdateCandidateProfileDto) {
    // Calculate profile completeness
    let completeness = 30;
    if (dto.headline) completeness += 20;
    if (dto.bio) completeness += 15;
    if (dto.githubUsername) completeness += 15;
    if (dto.careerGoals && dto.careerGoals.length > 0) completeness += 10;
    if (dto.targetSkills && dto.targetSkills.length > 0) completeness += 10;

    return this.prisma.candidateProfile.update({
      where: { userId },
      data: {
        ...(dto.headline !== undefined && { headline: dto.headline }),
        ...(dto.bio !== undefined && { bio: dto.bio }),
        ...(dto.githubUsername !== undefined && { githubUsername: dto.githubUsername }),
        ...(dto.careerGoals !== undefined && { careerGoals: dto.careerGoals }),
        ...(dto.targetSkills !== undefined && { targetSkills: dto.targetSkills }),
        profileComplete: Math.min(100, completeness),
      },
      include: {
        skillProfiles: { include: { skill: true } },
        credentials: true,
      },
    });
  }

  async getDashboard(userId: string) {
    const candidate = await this.getProfile(userId);

    // Recommended challenges based on target skills or missing high-confidence verified skills
    const targetSkillNames = candidate.targetSkills || [];
    const recommendedChallenges = await this.prisma.challenge.findMany({
      where: {
        isPublished: true,
        ...(targetSkillNames.length > 0 && {
          skill: { name: { in: targetSkillNames } },
        }),
      },
      take: 4,
      include: { skill: true },
    });

    // Compute aggregated ESIE summary metrics
    const skills = candidate.skillProfiles || [];
    const avgScore = skills.length > 0
      ? skills.reduce((acc, s) => acc + s.proficiencyScore, 0) / skills.length
      : 0;
    const avgConfidence = skills.length > 0
      ? skills.reduce((acc, s) => acc + s.confidenceScore, 0) / skills.length
      : 0;

    return {
      profile: candidate,
      metrics: {
        verifiedSkillCount: skills.length,
        averageProficiency: Math.round(avgScore * 10) / 10,
        averageConfidence: Math.round(avgConfidence * 100) / 100,
        credentialsEarned: candidate.credentials.length,
        profileCompleteness: candidate.profileComplete,
      },
      verifiedSkills: skills,
      recommendedChallenges,
      recentSubmissions: candidate.submissions,
    };
  }
}
