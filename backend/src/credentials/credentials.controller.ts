import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CredentialsService } from './credentials.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Verifiable Digital Credentials (Ed25519)')
@Controller('credentials')
export class CredentialsController {
  constructor(private readonly credentialsService: CredentialsService) {}

  @Get('verify/:identifier')
  @ApiOperation({ summary: 'Publicly verify a credential signature and inspection audit trail' })
  async verifyCredential(@Param('identifier') identifier: string) {
    return this.credentialsService.verifyCredential(identifier);
  }

  @Post('issue')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Issue an Ed25519 signed credential once candidate meets ESIE threshold' })
  async issueCredential(@Req() req: any, @Body('skillSlug') skillSlug: string) {
    return this.credentialsService.issueCredential(req.user.candidate.id, skillSlug);
  }

  @Post(':identifier/revoke')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Revoke a credential due to flagged plagiarism or appeal decision' })
  async revokeCredential(
    @Param('identifier') identifier: string,
    @Body('reason') reason: string,
    @Req() req: any,
  ) {
    return this.credentialsService.revokeCredential(identifier, reason, req.user.id);
  }

  @Get('my-credentials')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List all digital credentials earned by current candidate' })
  async getMyCredentials(@Req() req: any) {
    return this.credentialsService.getCandidateCredentials(req.user.candidate.id);
  }
}
