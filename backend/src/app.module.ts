import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { SkillsModule } from './skills/skills.module';
import { ChallengesModule } from './challenges/challenges.module';
import { CandidatesModule } from './candidates/candidates.module';
import { RecruitersModule } from './recruiters/recruiters.module';
import { JobsModule } from './jobs/jobs.module';
import { SubmissionsModule } from './submissions/submissions.module';
import { GithubModule } from './github/github.module';
import { VivaModule } from './viva/viva.module';
import { SkillIntelligenceModule } from './skill-intelligence/skill-intelligence.module';
import { CredentialsModule } from './credentials/credentials.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    SkillsModule,
    ChallengesModule,
    CandidatesModule,
    RecruitersModule,
    JobsModule,
    SubmissionsModule,
    GithubModule,
    VivaModule,
    SkillIntelligenceModule,
    CredentialsModule,
  ],
})
export class AppModule {}
