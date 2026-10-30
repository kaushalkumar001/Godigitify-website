import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check() {
    let databaseStatus = 'ok';
    let latency = 0;

    const start = Date.now();
    try {
      await this.prisma.$runCommandRaw({ ping: 1 });
      latency = Date.now() - start;
    } catch {
      databaseStatus = 'error';
    }

    const memoryUsage = process.memoryUsage();

    return {
      status: databaseStatus === 'ok' ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      services: {
        database: {
          status: databaseStatus,
          latencyMs: latency,
        },
      },
      system: {
        memory: {
          rssMb: Math.round(memoryUsage.rss / 1024 / 1024),
          heapTotalMb: Math.round(memoryUsage.heapTotal / 1024 / 1024),
          heapUsedMb: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        },
        nodeVersion: process.version,
      },
    };
  }

  async getMetrics() {
    const [
      totalUsers,
      totalInquiries,
      pendingInquiries,
      totalProjects,
      totalBookings,
      totalSubscribers,
      totalJobs,
      totalApplications,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.contactInquiry.count(),
      this.prisma.contactInquiry.count({ where: { status: 'PENDING' } }),
      this.prisma.project.count(),
      this.prisma.booking.count(),
      this.prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      this.prisma.jobOpening.count({ where: { isActive: true } }),
      this.prisma.jobApplication.count(),
    ]);

    return {
      users: { total: totalUsers },
      inquiries: { total: totalInquiries, pending: pendingInquiries },
      projects: { total: totalProjects },
      bookings: { total: totalBookings },
      newsletter: { activeSubscribers: totalSubscribers },
      careers: { activeJobs: totalJobs, totalApplications },
      timestamp: new Date().toISOString(),
    };
  }
}

