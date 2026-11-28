import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { VivaService } from './viva.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Adaptive AI Technical Viva')
@Controller('viva')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class VivaController {
  constructor(private readonly vivaService: VivaService) {}

  @Get('questions/:skillSlug')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Generate tailored adaptive viva questions based on candidate skill & code' })
  async getQuestions(@Req() req: any, @Param('skillSlug') skillSlug: string) {
    return this.vivaService.getQuestions(req.user.id, skillSlug);
  }

  @Post('submit')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Submit candidate responses for rubric-based AI evaluation and confidence elevation' })
  async submitAnswers(
    @Req() req: any,
    @Body('skillSlug') skillSlug: string,
    @Body('answers') answers: { questionId: string; candidateAnswer: string }[],
  ) {
    return this.vivaService.submitAnswers(req.user.id, skillSlug, answers);
  }
}
