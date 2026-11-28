import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SkillsService } from './skills.service';

@ApiTags('Skills & Graph')
@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve list of all verified skills' })
  async findAll() {
    return this.skillsService.findAll();
  }

  @Get('graph')
  @ApiOperation({ summary: 'Retrieve dynamic skill graph ontology nodes and edges' })
  async getGraph() {
    return this.skillsService.getSkillGraph();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get detailed skill information by slug' })
  async findBySlug(@Param('slug') slug: string) {
    return this.skillsService.findBySlug(slug);
  }
}
