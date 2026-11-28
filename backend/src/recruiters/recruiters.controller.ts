import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { RecruitersService } from './recruiters.service';
import { SearchCandidatesDto } from './dto/search-candidates.dto';
import { CompareCandidatesDto } from './dto/compare-candidates.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Recruiters & Talent Discovery')
@Controller('recruiters')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class RecruitersController {
  constructor(private readonly recruitersService: RecruitersService) {}

  @Get('dashboard')
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Get recruiter dashboard overview and hiring metrics' })
  async getDashboard(@Req() req: any) {
    return this.recruitersService.getDashboard(req.user.id);
  }

  @Get('candidates')
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Search and filter verified candidates by skill competencies and confidence' })
  async searchCandidates(@Query() dto: SearchCandidatesDto) {
    return this.recruitersService.searchCandidates(dto);
  }

  @Get('candidates/:id')
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Inspect full candidate verification portfolio and multi-source evidence' })
  async inspectCandidate(@Param('id') candidateId: string) {
    return this.recruitersService.inspectCandidate(candidateId);
  }

  @Post('compare')
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Side-by-side comparison matrix across verified skills for candidates' })
  async compareCandidates(@Body() dto: CompareCandidatesDto) {
    return this.recruitersService.compareCandidates(dto);
  }
}
