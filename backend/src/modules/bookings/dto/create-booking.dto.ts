import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({ example: 'Jordan Belfort', description: 'Client full name' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: 'jordan@investments.com', description: 'Client email' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiPropertyOptional({ example: '+1 (555) 345-6789' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    example: 'AI Architecture Advisory',
    description: 'Requested service type or consultation category',
  })
  @IsString()
  @IsNotEmpty()
  serviceType: string;

  @ApiProperty({ example: '2026-11-15T00:00:00.000Z', description: 'Preferred date (ISO 8601)' })
  @IsDateString()
  @IsNotEmpty()
  preferredDate: string;

  @ApiProperty({ example: '10:00 AM - 11:00 AM', description: 'Preferred time slot' })
  @IsString()
  @IsNotEmpty()
  timeSlot: string;

  @ApiPropertyOptional({ example: 'Looking to migrate legacy ERP to autonomous agent architecture' })
  @IsOptional()
  @IsString()
  notes?: string;
}

