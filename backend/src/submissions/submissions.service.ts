import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RunCodeDto } from './dto/run-code.dto';
import { SubmitCodeDto } from './dto/submit-code.dto';
import { EvidenceSourceType, SubmissionStatus } from '@prisma/client';

@Injectable()
export class SubmissionsService {
  private aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';

  constructor(private prisma: PrismaService) {}

  async runCode(userId: string, dto: RunCodeDto) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id: dto.challengeId },
      include: {
        versions: {
          take: 1,
          orderBy: { version: 'desc' },
          include: {
            testCases: { where: { isHidden: false } }, // ONLY public test cases for dry-run
          },
        },
      },
    });

    if (!challenge || !challenge.versions[0]) {
      throw new NotFoundException('Challenge or test cases not found');
    }

    const testCases = challenge.versions[0].testCases.map((tc) => ({
      id: tc.id,
      input: tc.input,
      expected: tc.expected,
      is_hidden: false,
    }));

    try {
      const response = await fetch(`${this.aiServiceUrl}/execution/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: dto.code,
          language: dto.language,
          test_cases: testCases,
          timeout_seconds: 3.0,
        }),
      });

      if (!response.ok) {
        throw new Error('Sandbox runner execution failed');
      }

      return await response.json();
    } catch (err: any) {
      throw new InternalServerErrorException(`Code execution failed: ${err.message}`);
    }
  }

  async submitCode(userId: string, dto: SubmitCodeDto) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
    });

    if (!candidate) {
      throw new NotFoundException('Candidate profile required for submission');
    }

    const challenge = await this.prisma.challenge.findUnique({
      where: { id: dto.challengeId },
      include: {
        skill: true,
        versions: {
          take: 1,
          orderBy: { version: 'desc' },
          include: { testCases: true }, // BOTH public and hidden test cases
        },
      },
    });

    if (!challenge || !challenge.versions[0]) {
      throw new NotFoundException('Challenge not found');
    }

    const allTestCases = challenge.versions[0].testCases.map((tc) => ({
      id: tc.id,
      input: tc.input,
      expected: tc.expected,
      is_hidden: tc.isHidden,
    }));

    // Execute in sandboxed worker
    let execResult: any;
    try {
      const response = await fetch(`${this.aiServiceUrl}/execution/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: dto.code,
          language: dto.language,
          test_cases: allTestCases,
          timeout_seconds: 3.0,
        }),
      });
      execResult = await response.json();
    } catch (err: any) {
      throw new InternalServerErrorException(`Sandbox worker failed: ${err.message}`);
    }

    const score = (execResult.passed_count / Math.max(1, execResult.total_count)) * 100;
    const isPassed = execResult.passed_count === execResult.total_count;

    // Persist Submission and ExecutionResult
    const submission = await this.prisma.submission.create({
      data: {
        candidateId: candidate.id,
        challengeId: challenge.id,
        language: dto.language,
        code: dto.code,
        status: isPassed ? SubmissionStatus.COMPLETED : SubmissionStatus.FAILED,
        score: Math.round(score * 10) / 10,
        executionResult: {
          create: {
            passedCount: execResult.passed_count,
            totalCount: execResult.total_count,
            executionTimeMs: execResult.overall_execution_time_ms,
            memoryUsedKb: execResult.memory_used_kb,
            stdout: execResult.logs,
          },
        },
      },
      include: {
        executionResult: true,
      },
    });

    // Record verified SkillEvidence
    await this.prisma.skillEvidence.create({
      data: {
        candidateId: candidate.id,
        skillId: challenge.skillId,
        submissionId: submission.id,
        sourceType: EvidenceSourceType.CODING_ASSESSMENT,
        score: submission.score,
        weight: 0.30,
        qualityRating: 0.95,
        explanationJson: {
          challengeTitle: challenge.title,
          passedRatio: `${execResult.passed_count}/${execResult.total_count}`,
          runtimeMs: execResult.overall_execution_time_ms,
        },
      },
    });

    // Update candidate SkillProfile
    const existingProfile = await this.prisma.skillProfile.findUnique({
      where: {
        candidateId_skillId: {
          candidateId: candidate.id,
          skillId: challenge.skillId,
        },
      },
    });

    if (existingProfile) {
      await this.prisma.skillProfile.update({
        where: { id: existingProfile.id },
        data: {
          proficiencyScore: Math.round(((existingProfile.proficiencyScore + submission.score) / 2) * 10) / 10,
          confidenceScore: Math.min(0.99, existingProfile.confidenceScore + 0.05),
          evidenceCount: existingProfile.evidenceCount + 1,
          lastAssessedAt: new Date(),
        },
      });
    } else {
      await this.prisma.skillProfile.create({
        data: {
          candidateId: candidate.id,
          skillId: challenge.skillId,
          proficiencyScore: submission.score,
          confidenceScore: 0.70,
          evidenceCount: 1,
          lastAssessedAt: new Date(),
        },
      });
    }

    return {
      submissionId: submission.id,
      score: submission.score,
      status: submission.status,
      executionResult: execResult,
    };
  }

  async getHistory(userId: string, challengeId: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
    });

    if (!candidate) return [];

    return this.prisma.submission.findMany({
      where: {
        candidateId: candidate.id,
        challengeId,
      },
      include: { executionResult: true },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });
  }
}
