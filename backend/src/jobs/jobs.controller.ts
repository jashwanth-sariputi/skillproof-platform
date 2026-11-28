import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { InviteCandidateDto } from './dto/invite-candidate.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Jobs & Candidate Matching')
@Controller('jobs')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Post()
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Create a job posting with mandatory and weighted skill requirements' })
  async createJob(@Req() req: any, @Body() dto: CreateJobDto) {
    return this.jobsService.createJob(req.user.id, dto);
  }

  @Get()
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'List all jobs for current recruiter company' })
  async getCompanyJobs(@Req() req: any) {
    return this.jobsService.getCompanyJobs(req.user.id);
  }

  @Get(':id/matches')
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Get candidate match ranking evaluated against job skill criteria' })
  async getJobMatches(@Param('id') jobId: string) {
    return this.jobsService.getJobMatches(jobId);
  }

  @Post('invite')
  @Roles(Role.RECRUITER, Role.ADMIN)
  @ApiOperation({ summary: 'Invite a verified candidate to complete an assessment' })
  async inviteCandidate(@Req() req: any, @Body() dto: InviteCandidateDto) {
    return this.jobsService.inviteCandidate(req.user.id, dto);
  }
}
