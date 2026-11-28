import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJobDto } from './dto/create-job.dto';
import { InviteCandidateDto } from './dto/invite-candidate.dto';

@Injectable()
export class JobsService {
  constructor(private prisma: PrismaService) {}

  async createJob(userId: string, dto: CreateJobDto) {
    const recruiter = await this.prisma.recruiterProfile.findUnique({
      where: { userId },
      include: { company: true },
    });

    if (!recruiter || !recruiter.companyId) {
      throw new BadRequestException('Recruiter must be associated with a company to create job postings');
    }

    const job = await this.prisma.jobRole.create({
      data: {
        companyId: recruiter.companyId,
        title: dto.title,
        description: dto.description,
        location: dto.location || 'Remote',
        requirements: {
          create: dto.requirements.map((req) => ({
            skillId: req.skillId,
            minScore: req.minScore,
            isMandatory: req.isMandatory,
            weight: req.weight || 1.0,
          })),
        },
      },
      include: {
        requirements: { include: { skill: true } },
      },
    });

    return job;
  }

  async getCompanyJobs(userId: string) {
    const recruiter = await this.prisma.recruiterProfile.findUnique({
      where: { userId },
    });

    if (!recruiter || !recruiter.companyId) {
      return [];
    }

    return this.prisma.jobRole.findMany({
      where: { companyId: recruiter.companyId },
      include: {
        requirements: { include: { skill: true } },
        matches: {
          include: {
            candidate: {
              include: { user: { select: { firstName: true, lastName: true, email: true } } },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getJobMatches(jobId: string) {
    const job = await this.prisma.jobRole.findUnique({
      where: { id: jobId },
      include: {
        requirements: { include: { skill: true } },
      },
    });

    if (!job) {
      throw new NotFoundException(`Job with ID ${jobId} not found`);
    }

    // Evaluate all public candidates against requirements
    const candidates = await this.prisma.candidateProfile.findMany({
      where: { isPublic: true },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
        skillProfiles: { include: { skill: true } },
        credentials: true,
      },
    });

    const evaluatedMatches = candidates.map((cand) => {
      let totalWeight = 0;
      let earnedScore = 0;
      let hasFailedMandatory = false;
      const criterionBreakdown: Record<string, any> = {};

      job.requirements.forEach((req) => {
        totalWeight += req.weight;
        const candidateSkill = cand.skillProfiles.find((sp) => sp.skillId === req.skillId);
        const score = candidateSkill ? candidateSkill.proficiencyScore : 0;
        const confidence = candidateSkill ? candidateSkill.confidenceScore : 0;

        const isMet = score >= req.minScore;
        if (req.isMandatory && !isMet) {
          hasFailedMandatory = true;
        }

        const fulfillmentRatio = Math.min(1.0, score / Math.max(1, req.minScore));
        earnedScore += fulfillmentRatio * req.weight;

        criterionBreakdown[req.skill.name] = {
          candidateScore: score,
          requiredScore: req.minScore,
          confidence,
          isMandatory: req.isMandatory,
          fulfilled: isMet,
        };
      });

      // Calculate normalized match percentage
      let matchScore = totalWeight > 0 ? (earnedScore / totalWeight) * 100 : 0;
      if (hasFailedMandatory) {
        matchScore *= 0.6; // explainable penalty for missing mandatory core competency
      }
      matchScore = Math.round(matchScore * 10) / 10;

      return {
        candidate: {
          id: cand.id,
          name: `${cand.user.firstName} ${cand.user.lastName}`,
          headline: cand.headline,
          credentialsCount: cand.credentials.length,
        },
        matchScore,
        hasFailedMandatory,
        criterionBreakdown,
      };
    });

    return {
      job,
      matches: evaluatedMatches.sort((a, b) => b.matchScore - a.matchScore),
    };
  }

  async inviteCandidate(userId: string, dto: InviteCandidateDto) {
    const recruiter = await this.prisma.recruiterProfile.findUnique({
      where: { userId },
    });

    if (!recruiter || !recruiter.companyId) {
      throw new BadRequestException('Recruiter must be associated with a company');
    }

    const invitation = await this.prisma.assessmentInvitation.create({
      data: {
        companyId: recruiter.companyId,
        candidateId: dto.candidateId,
        assessmentId: dto.assessmentId,
        status: 'PENDING',
        expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days expiration
      },
      include: {
        assessment: true,
        candidate: { include: { user: true } },
      },
    });

    // Create candidate notification
    await this.prisma.notification.create({
      data: {
        userId: invitation.candidate.userId,
        title: 'New Assessment Invitation',
        message: `You have been invited to complete "${invitation.assessment.title}"`,
        link: `/assessments/${invitation.assessmentId}`,
      },
    });

    return invitation;
  }
}
