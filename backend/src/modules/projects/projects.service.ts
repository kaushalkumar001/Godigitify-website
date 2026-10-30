import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateProjectDto, userId?: string) {
    const cleanSubdomain = dto.subdomain.toLowerCase().trim();
    const existingSubdomain = await this.prisma.project.findUnique({
      where: { subdomain: cleanSubdomain },
    });

    if (existingSubdomain) {
      throw new ConflictException(`The subdomain "${cleanSubdomain}.godigitify.app" is already in use.`);
    }

    const slug = `${cleanSubdomain}-${Date.now().toString(36)}`;

    const project = await this.prisma.project.create({
      data: {
        name: dto.name,
        slug,
        goal: dto.goal,
        template: dto.template,
        subdomain: cleanSubdomain,
        customDomain: dto.customDomain,
        config: dto.config,
        status: 'BUILDING',
        ownerId: userId || null,
      },
    });

    return {
      message: 'Workspace and project scaffolded successfully.',
      project,
      previewUrl: `https://${cleanSubdomain}.godigitify.app`,
    };
  }

  async checkSubdomainAvailable(subdomain: string) {
    const clean = subdomain.toLowerCase().trim();
    const existing = await this.prisma.project.findUnique({
      where: { subdomain: clean },
    });
    return {
      subdomain: clean,
      available: !existing,
      fullDomain: `${clean}.godigitify.app`,
    };
  }

  async findAllForUser(userId: string, role?: string) {
    if (role === 'ADMIN') {
      return this.prisma.project.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
          owner: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
        },
      });
    }

    return this.prisma.project.findMany({
      where: { ownerId: userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId: string, role?: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        owner: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
      },
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    if (role !== 'ADMIN' && project.ownerId && project.ownerId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    return project;
  }

  async update(id: string, dto: UpdateProjectDto, userId: string, role?: string) {
    await this.findOne(id, userId, role);

    return this.prisma.project.update({
      where: { id },
      data: {
        ...(dto.name && { name: dto.name }),
        ...(dto.customDomain !== undefined && { customDomain: dto.customDomain }),
        ...(dto.status && { status: dto.status }),
        ...(dto.config !== undefined && { config: dto.config }),
      },
    });
  }

  async remove(id: string, userId: string, role?: string) {
    await this.findOne(id, userId, role);
    return this.prisma.project.delete({ where: { id } });
  }
}

