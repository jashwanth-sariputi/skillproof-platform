import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SkillIntelligenceService } from './skill-intelligence.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Evidence-Based Skill Intelligence Engine (ESIE)')
@Controller('skill-intelligence')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class SkillIntelligenceController {
  constructor(private readonly service: SkillIntelligenceService) {}

  @Get('profile')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Get candidate complete ESIE intelligence profile with multi-source evidence' })
  async getProfileIntelligence(@Req() req: any) {
    return this.service.getProfileIntelligence(req.user.id);
  }

  @Get('recalculate/:skillSlug')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Trigger ESIE mathematical recalculation for a skill across heterogeneous evidence' })
  async recalculateSkill(@Req() req: any, @Param('skillSlug') skillSlug: string) {
    return this.service.recalculateSkillESIE(req.user.id, skillSlug);
  }

  @Get('gap-analysis')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Personalized Skill Gap Analyzer comparing verified skills to role benchmarks' })
  async analyzeGap(@Req() req: any, @Query('role') roleKey?: string) {
    return this.service.analyzeSkillGap(req.user.id, roleKey);
  }
}
