import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Coding Challenges & AI Generator')
@Controller('challenges')
export class ChallengesController {
  constructor(private readonly challengesService: ChallengesService) {}

  @Get()
  @ApiOperation({ summary: 'List published challenges' })
  async findAll(@Query('skill') skillSlug?: string) {
    return this.challengesService.findAll(skillSlug);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get challenge details and public test cases by slug' })
  async findBySlug(@Param('slug') slug: string) {
    return this.challengesService.findBySlug(slug);
  }

  @Post('generate')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Generate domain-specific technical challenge via AI engine (Admin review)' })
  async generateChallenge(
    @Body('skillId') skillId: string,
    @Body('difficulty') difficulty: string,
  ) {
    return this.challengesService.generateAiChallenge(skillId, difficulty);
  }

  @Post(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve and publish a challenge version' })
  async publishChallenge(@Param('id') challengeId: string) {
    return this.challengesService.publishChallenge(challengeId);
  }
}
