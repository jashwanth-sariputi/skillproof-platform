import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GithubService } from './github.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('GitHub Intelligence Analyzer')
@Controller('github')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class GithubController {
  constructor(private readonly githubService: GithubService) {}

  @Get('repositories')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Get connected and verified GitHub repositories' })
  async getRepositories(@Req() req: any) {
    return this.githubService.getRepositories(req.user.id);
  }

  @Post('analyze')
  @Roles(Role.CANDIDATE, Role.ADMIN)
  @ApiOperation({ summary: 'Perform Tree-sitter AST, complexity, and commit authorship analysis on a repository' })
  async analyzeRepository(@Req() req: any, @Body('repoUrl') repoUrl: string) {
    return this.githubService.analyzeRepository(req.user.id, repoUrl);
  }
}
