import { Module } from '@nestjs/common';
import { SkillIntelligenceService } from './skill-intelligence.service';
import { SkillIntelligenceController } from './skill-intelligence.controller';

@Module({
  controllers: [SkillIntelligenceController],
  providers: [SkillIntelligenceService],
  exports: [SkillIntelligenceService],
})
export class SkillIntelligenceModule {}
