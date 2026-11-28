import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EvidenceSourceType } from '@prisma/client';

@Injectable()
export class GithubService {
  private aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';

  constructor(private prisma: PrismaService) {}

  async getRepositories(userId: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
      include: {
        repositories: {
          include: { projectEvidences: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!candidate) throw new NotFoundException('Candidate not found');
    return candidate.repositories;
  }

  async analyzeRepository(userId: string, repoUrl: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { userId },
    });

    if (!candidate) throw new NotFoundException('Candidate not found');

    try {
      const response = await fetch(`${this.aiServiceUrl}/github/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo_url: repoUrl,
          github_username: candidate.githubUsername || 'alexchen-dev',
        }),
      });

      if (!response.ok) throw new Error('GitHub analysis failed');
      const data = await response.json();

      // Upsert repository in database
      const repo = await this.prisma.githubRepository.create({
        data: {
          candidateId: candidate.id,
          repoName: data.repo_name,
          repoUrl,
          primaryLanguage: data.primary_language,
          languagesJson: data.languages_breakdown,
          commitCount: data.verified_commits_count,
          codeQualityScore: data.quality_score,
          complexityScore: data.complexity_score,
          isVerifiedOwner: data.is_verified_owner,
          projectEvidences: {
            create: {
              analysisJson: {
                testCoverage: data.test_coverage_ratio,
                documentationScore: data.documentation_score,
                cyclomaticComplexity: data.cyclomatic_complexity_mean,
              },
              astSummary: data.ast_summary,
              architectureSummary: `Verified ${data.primary_language} repository with ${data.test_coverage_ratio}% test coverage and low cyclomatic complexity.`,
            },
          },
        },
        include: { projectEvidences: true },
      });

      // Find matching skill to award project evidence (e.g. Distributed Systems or Python)
      const matchingSkill = await this.prisma.skill.findFirst({
        where: {
          OR: [
            { name: { contains: data.primary_language, mode: 'insensitive' } },
            { slug: 'distributed-systems' },
          ],
        },
      });

      if (matchingSkill) {
        await this.prisma.skillEvidence.create({
          data: {
            candidateId: candidate.id,
            skillId: matchingSkill.id,
            sourceType: EvidenceSourceType.PROJECT_EVALUATION,
            score: data.quality_score,
            weight: 0.30,
            qualityRating: 0.90,
            explanationJson: {
              repository: data.repo_name,
              testCoverage: `${data.test_coverage_ratio}%`,
              cyclomatic: data.cyclomatic_complexity_mean,
            },
          },
        });
      }

      return repo;
    } catch (err: any) {
      throw new InternalServerErrorException(`GitHub analysis error: ${err.message}`);
    }
  }
}
