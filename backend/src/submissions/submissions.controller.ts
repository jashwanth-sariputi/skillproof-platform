import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SubmissionsService } from './submissions.service';
import { RunCodeDto } from './dto/run-code.dto';
import { SubmitCodeDto } from './dto/submit-code.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Submissions & Sandboxed Execution')
@Controller('submissions')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class SubmissionsController {
  constructor(private readonly submissionsService: SubmissionsService) {}

  @Post('run')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Dry-run code against public test cases in isolated sandbox' })
  async runCode(@Req() req: any, @Body() dto: RunCodeDto) {
    return this.submissionsService.runCode(req.user.id, dto);
  }

  @Post('submit')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Formally submit solution: evaluates against hidden test suite & updates skill profile' })
  async submitCode(@Req() req: any, @Body() dto: SubmitCodeDto) {
    return this.submissionsService.submitCode(req.user.id, dto);
  }

  @Get('history/:challengeId')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Get candidate submission history for a challenge' })
  async getHistory(@Req() req: any, @Param('challengeId') challengeId: string) {
    return this.submissionsService.getHistory(req.user.id, challengeId);
  }
}
