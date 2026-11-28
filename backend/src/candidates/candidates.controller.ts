import { Body, Controller, Get, Put, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CandidatesService } from './candidates.service';
import { UpdateCandidateProfileDto } from './dto/update-profile.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Candidates')
@Controller('candidates')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Get('profile')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Get current candidate profile with verified skills and credentials' })
  async getProfile(@Req() req: any) {
    return this.candidatesService.getProfile(req.user.id);
  }

  @Put('profile')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Update candidate career goals, target skills, headline and bio' })
  async updateProfile(@Req() req: any, @Body() dto: UpdateCandidateProfileDto) {
    return this.candidatesService.updateProfile(req.user.id, dto);
  }

  @Get('dashboard')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Get aggregated candidate dashboard, metrics, and recommendations' })
  async getDashboard(@Req() req: any) {
    return this.candidatesService.getDashboard(req.user.id);
  }
}
