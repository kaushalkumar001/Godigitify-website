import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingStatusDto } from './dto/update-booking-status.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBookingDto, userId?: string) {
    const booking = await this.prisma.booking.create({
      data: {
        fullName: dto.fullName,
        email: dto.email.toLowerCase(),
        phone: dto.phone,
        serviceType: dto.serviceType,
        preferredDate: new Date(dto.preferredDate),
        timeSlot: dto.timeSlot,
        notes: dto.notes,
        userId: userId || null,
      },
    });

    return {
      message: 'Booking consultation scheduled successfully.',
      booking,
    };
  }

  async getAvailableSlots(dateString: string) {
    const allSlots = [
      '09:00 AM - 10:00 AM',
      '10:00 AM - 11:00 AM',
      '11:00 AM - 12:00 PM',
      '02:00 PM - 03:00 PM',
      '03:00 PM - 04:00 PM',
      '04:00 PM - 05:00 PM',
    ];

    if (!dateString) {
      return { availableSlots: allSlots };
    }

    const targetDate = new Date(dateString);
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    const booked = await this.prisma.booking.findMany({
      where: {
        preferredDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
      select: { timeSlot: true },
    });

    const bookedSlots = new Set(booked.map((b) => b.timeSlot));
    const availableSlots = allSlots.filter((slot) => !bookedSlots.has(slot));

    return {
      date: dateString,
      availableSlots,
    };
  }

  async findAll(userId?: string, role?: string) {
    if (role === 'ADMIN') {
      return this.prisma.booking.findMany({
        orderBy: { preferredDate: 'asc' },
        include: {
          user: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
        },
      });
    }

    return this.prisma.booking.findMany({
      where: { userId },
      orderBy: { preferredDate: 'asc' },
    });
  }

  async updateStatus(id: string, dto: UpdateBookingStatusDto) {
    const existing = await this.prisma.booking.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: dto.status },
    });
  }
}

