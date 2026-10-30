import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { UpdateInquiryStatusDto } from './dto/update-inquiry-status.dto';
import { InquiryQueryDto } from './dto/inquiry-query.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async create(dto: CreateInquiryDto, userId?: string) {
    const inquiry = await this.prisma.contactInquiry.create({
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email.toLowerCase(),
        phone: dto.phone,
        company: dto.company,
        message: dto.message,
        inquiryType: dto.inquiryType || 'General',
        inquiryTitle: dto.inquiryTitle,
        agreeComm: dto.agreeComm ?? false,
        agreeConsent: dto.agreeConsent ?? false,
        userId: userId || null,
      },
    });

    // Dispatch webhook / email notifications asynchronously
    this.dispatchLeadNotification(inquiry);

    return {
      message: 'Inquiry received successfully. Our engineering and solutions team will reach out shortly.',
      inquiryId: inquiry.id,
    };
  }

  async findAll(query: InquiryQueryDto) {
    const { status, search, page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (status) {
      where.status = status;
    }
    if (search) {
      where.OR = [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { email: { contains: search } },
        { company: { contains: search } },
        { message: { contains: search } },
        { inquiryTitle: { contains: search } },
      ];
    }

    const [total, inquiries] = await Promise.all([
      this.prisma.contactInquiry.count({ where }),
      this.prisma.contactInquiry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      }),
    ]);

    return {
      items: inquiries,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const inquiry = await this.prisma.contactInquiry.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!inquiry) {
      throw new NotFoundException(`Inquiry with ID ${id} not found`);
    }

    return inquiry;
  }

  async updateStatus(id: string, dto: UpdateInquiryStatusDto) {
    await this.findOne(id);

    return this.prisma.contactInquiry.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.notes !== undefined && { notes: dto.notes }),
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.contactInquiry.delete({ where: { id } });
  }

  private dispatchLeadNotification(inquiry: any) {
    const adminEmail = this.configService.get<string>('notification.adminEmail');
    const webhookUrl = this.configService.get<string>('notification.crmWebhookUrl');

    this.logger.log(
      `[CRM PIPELINE] New inquiry received from ${inquiry.firstName} ${inquiry.lastName} (${inquiry.email}) - Category: ${inquiry.inquiryType} | Dispatched to ${adminEmail}`,
    );

    if (webhookUrl) {
      this.logger.log(`[CRM PIPELINE] Triggering simulated CRM webhook at ${webhookUrl}`);
    }
  }
}

