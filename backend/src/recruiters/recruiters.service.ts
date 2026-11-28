import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SearchCandidatesDto } from './dto/search-candidates.dto';
import { CompareCandidatesDto } from './dto/compare-candidates.dto';

@Injectable()
export class RecruitersService {
  constructor(private prisma: PrismaService) {}

  async getDashboard(userId: string) {
    const recruiter = await this.prisma.recruiterProfile.findUnique({
      where: { userId },
      include: {
        company: {
          include: {
            jobRoles: {
              where: { isActive: true },
              include: { requirements: { include: { skill: true } }, matches: true },
            },
            invitations: {
              include: { candidate: { include: { user: true } }, assessment: true },
            },
          },
        },
      },
    });

    if (!recruiter) {
      throw new NotFoundException('Recruiter profile not found');
    }

    const totalVerifiedCandidates = await this.prisma.candidateProfile.count({
      where: { skillProfiles: { some: { proficiencyScore: { gt: 50 } } } },
    });

    const activeJobs = recruiter.company?.jobRoles || [];
    const invitations = recruiter.company?.invitations || [];

    return {
      recruiter,
      company: recruiter.company,
      metrics: {
        activeJobPostings: activeJobs.length,
        totalVerifiedCandidatesInTalentPool: totalVerifiedCandidates,
        pendingInvitations: invitations.filter((i) => i.status === 'PENDING').length,
        completedInvitations: invitations.filter((i) => i.status === 'ACCEPTED').length,
      },
      activeJobs,
      recentInvitations: invitations.slice(0, 5),
    };
  }

  async searchCandidates(dto: SearchCandidatesDto) {
    const minScore = dto.minProficiency ?? 0;
    const minConf = dto.minConfidence ?? 0;

    const candidates = await this.prisma.candidateProfile.findMany({
      where: {
        isPublic: true,
        ...(dto.query && {
          OR: [
            { user: { firstName: { contains: dto.query, mode: 'insensitive' } } },
            { user: { lastName: { contains: dto.query, mode: 'insensitive' } } },
            { headline: { contains: dto.query, mode: 'insensitive' } },
          ],
        }),
        ...(dto.skill && {
          skillProfiles: {
            some: {
              skill: { name: { contains: dto.skill, mode: 'insensitive' } },
              proficiencyScore: { gte: minScore },
              confidenceScore: { gte: minConf },
            },
          },
        }),
      },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true, email: true } },
        skillProfiles: {
          include: { skill: true },
          orderBy: { proficiencyScore: 'desc' },
        },
        credentials: { where: { status: 'ISSUED' } },
        evidences: { take: 3, orderBy: { createdAt: 'desc' } },
      },
      take: 20,
    });

    return candidates.map((cand) => {
      const skills = cand.skillProfiles;
      const topSkills = skills.slice(0, 4);
      const overallProficiency = skills.length > 0
        ? Math.round((skills.reduce((acc, s) => acc + s.proficiencyScore, 0) / skills.length) * 10) / 10
        : 0;
      const avgConfidence = skills.length > 0
        ? Math.round((skills.reduce((acc, s) => acc + s.confidenceScore, 0) / skills.length) * 100) / 100
        : 0;

      return {
        id: cand.id,
        user: cand.user,
        headline: cand.headline,
        bio: cand.bio,
        githubUsername: cand.githubUsername,
        overallProficiency,
        avgConfidence,
        topSkills,
        credentialsCount: cand.credentials.length,
        evidenceCount: cand.evidences.length,
      };
    });
  }

  async inspectCandidate(candidateId: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { id: candidateId },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true, email: true } },
        skillProfiles: {
          include: { skill: true, history: true },
          orderBy: { proficiencyScore: 'desc' },
        },
        credentials: {
          where: { status: 'ISSUED' },
          include: { events: true },
        },
        repositories: {
          include: { projectEvidences: true },
        },
        evidences: {
          include: { skill: true, submission: { include: { challenge: true, executionResult: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!candidate) {
      throw new NotFoundException(`Candidate with ID ${candidateId} not found`);
    }

    return candidate;
  }

  async compareCandidates(dto: CompareCandidatesDto) {
    const candidates = await this.prisma.candidateProfile.findMany({
      where: { id: { in: dto.candidateIds } },
      include: {
        user: { select: { firstName: true, lastName: true, avatarUrl: true, email: true } },
        skillProfiles: { include: { skill: true } },
        credentials: true,
        evidences: { take: 5 },
      },
    });

    // Extract union of unique skills across all candidates
    const skillMap = new Map<string, { id: string; name: string; category: string }>();
    candidates.forEach((cand) => {
      cand.skillProfiles.forEach((sp) => {
        if (!skillMap.has(sp.skill.id)) {
          skillMap.set(sp.skill.id, {
            id: sp.skill.id,
            name: sp.skill.name,
            category: sp.skill.category,
          });
        }
      });
    });

    const comparisonMatrix = Array.from(skillMap.values()).map((skill) => {
      const candidateScores: Record<string, { score: number; confidence: number }> = {};
      candidates.forEach((c) => {
        const found = c.skillProfiles.find((sp) => sp.skillId === skill.id);
        candidateScores[c.id] = found
          ? { score: found.proficiencyScore, confidence: found.confidenceScore }
          : { score: 0, confidence: 0 };
      });
      return {
        skill,
        candidateScores,
      };
    });

    return {
      candidates: candidates.map((c) => ({
        id: c.id,
        name: `${c.user.firstName} ${c.user.lastName}`,
        headline: c.headline,
        credentialsCount: c.credentials.length,
        evidenceCount: c.evidences.length,
      })),
      matrix: comparisonMatrix,
    };
  }
}
