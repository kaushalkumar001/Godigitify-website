import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  SubscribeNewsletterDto,
  UnsubscribeNewsletterDto,
} from './dto/subscribe-newsletter.dto';

@Injectable()
export class NewsletterService {
  constructor(private readonly prisma: PrismaService) {}

  async subscribe(dto: SubscribeNewsletterDto) {
    const email = dto.email.toLowerCase();
    const existing = await this.prisma.newsletterSubscriber.findUnique({
      where: { email },
    });

    if (existing) {
      if (existing.isActive) {
        return {
          message: 'You are already subscribed to Godigitify insights & updates.',
          isNew: false,
        };
      }
      // Re-activate previously unsubscribed
      await this.prisma.newsletterSubscriber.update({
        where: { email },
        data: {
          isActive: true,
          unsubscribedAt: null,
          source: dto.source || existing.source,
        },
      });
      return {
        message: 'Welcome back! Your subscription has been reactivated.',
        isNew: false,
      };
    }

    await this.prisma.newsletterSubscriber.create({
      data: {
        email,
        source: dto.source || 'footer',
        isActive: true,
      },
    });

    return {
      message: 'Thank you for subscribing to Godigitify intelligence briefs.',
      isNew: true,
    };
  }

  async unsubscribe(dto: UnsubscribeNewsletterDto) {
    const email = dto.email.toLowerCase();
    const existing = await this.prisma.newsletterSubscriber.findUnique({
      where: { email },
    });

    if (!existing || !existing.isActive) {
      throw new NotFoundException('Subscription not found or already inactive');
    }

    await this.prisma.newsletterSubscriber.update({
      where: { email },
      data: {
        isActive: false,
        unsubscribedAt: new Date(),
      },
    });

    return { message: 'You have been successfully unsubscribed.' };
  }

  async findAll(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [total, subscribers] = await Promise.all([
      this.prisma.newsletterSubscriber.count(),
      this.prisma.newsletterSubscriber.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      items: subscribers,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}

