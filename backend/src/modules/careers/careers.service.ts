import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateJobDto } from './dto/create-job.dto';
import { ApplyJobDto } from './dto/apply-job.dto';
import { JobQueryDto } from './dto/apply-job.dto';

@Injectable()
export class CareersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllJobs(query: JobQueryDto) {
    const { categoryId, search } = query;
    const where: any = { isActive: true };

    if (categoryId && categoryId !== 'all') {
      where.categoryId = categoryId;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { summary: { contains: search } },
        { categoryName: { contains: search } },
      ];
    }

    const jobs = await this.prisma.jobOpening.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return jobs.map((job) => ({
      ...job,
      responsibilities: JSON.parse(job.responsibilities || '[]'),
      requirements: JSON.parse(job.requirements || '[]'),
    }));
  }

  async findOneJob(identifier: string) {
    const job = await this.prisma.jobOpening.findFirst({
      where: {
        OR: [{ id: identifier }, { slug: identifier }],
      },
    });

    if (!job) {
      throw new NotFoundException(`Job opening not found`);
    }

    return {
      ...job,
      responsibilities: JSON.parse(job.responsibilities || '[]'),
      requirements: JSON.parse(job.requirements || '[]'),
    };
  }

  async createJob(dto: CreateJobDto) {
    const slug = dto.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const job = await this.prisma.jobOpening.create({
      data: {
        title: dto.title,
        slug: `${slug}-${Date.now().toString(36)}`,
        categoryId: dto.categoryId,
        categoryName: dto.categoryName,
        location: dto.location,
        type: dto.type || 'Full-Time',
        experience: dto.experience,
        summary: dto.summary,
        responsibilities: JSON.stringify(dto.responsibilities),
        requirements: JSON.stringify(dto.requirements),
      },
    });

    return {
      message: 'Job opening published successfully.',
      job,
    };
  }

  async apply(dto: ApplyJobDto) {
    const job = await this.findOneJob(dto.jobId);

    const application = await this.prisma.jobApplication.create({
      data: {
        jobId: job.id,
        fullName: dto.fullName,
        email: dto.email.toLowerCase(),
        phone: dto.phone,
        linkedinUrl: dto.linkedinUrl,
        experienceYears: dto.experienceYears,
        coverLetter: dto.coverLetter,
        resumeUrl: dto.resumeUrl,
      },
    });

    return {
      message: 'Your application has been received! Our talent partner will review your profile.',
      applicationId: application.id,
    };
  }

  async findAllApplications() {
    return this.prisma.jobApplication.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        job: {
          select: { title: true, categoryName: true, location: true },
        },
      },
    });
  }
}

