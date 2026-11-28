import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SkillsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.skill.findMany({
      include: {
        children: { include: { child: true } },
        parents: { include: { parent: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findBySlug(slug: string) {
    const skill = await this.prisma.skill.findUnique({
      where: { slug },
      include: {
        children: { include: { child: true } },
        parents: { include: { parent: true } },
        challenges: { where: { isPublished: true } },
      },
    });

    if (!skill) {
      throw new NotFoundException(`Skill with slug ${slug} not found`);
    }

    return skill;
  }

  async getSkillGraph() {
    const skills = await this.prisma.skill.findMany();
    const relationships = await this.prisma.skillRelationship.findMany();

    const nodes = skills.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      category: s.category,
      description: s.description,
    }));

    const edges = relationships.map((r) => ({
      id: r.id,
      source: r.parentId,
      target: r.childId,
      type: r.type,
      weight: r.weight,
    }));

    return { nodes, edges };
  }
}
