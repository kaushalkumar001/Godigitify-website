import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateInquiryDto {
  @ApiProperty({ example: 'Sarah', description: 'Sender first name' })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'Connor', description: 'Sender last name' })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({ example: 'sarah@cyberdyne.com', description: 'Sender work email' })
  @IsEmail({}, { message: 'A valid email address is required' })
  @IsNotEmpty()
  email: string;

  @ApiPropertyOptional({ example: '+1 (555) 019-2834', description: 'Contact phone number' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'Cyberdyne Systems', description: 'Company or enterprise organization' })
  @IsOptional()
  @IsString()
  company?: string;

  @ApiProperty({
    example: 'Hello Godigitify team, we would like to discuss deploying autonomous agentic workflows.',
    description: 'Inquiry details and requirements',
  })
  @IsString()
  @MinLength(10, { message: 'Message must be at least 10 characters long' })
  message: string;

  @ApiPropertyOptional({ example: 'Publication', description: 'Inquiry origin or category' })
  @IsOptional()
  @IsString()
  inquiryType?: string;

  @ApiPropertyOptional({
    example: 'Autonomous Multi-Agent AI Frameworks (2026 Edition)',
    description: 'Specific publication or whitepaper requested',
  })
  @IsOptional()
  @IsString()
  inquiryTitle?: string;

  @ApiPropertyOptional({ example: true, description: 'Consent to receive communications' })
  @IsOptional()
  @IsBoolean()
  agreeComm?: boolean;

  @ApiPropertyOptional({ example: true, description: 'Consent to data processing privacy policy' })
  @IsOptional()
  @IsBoolean()
  agreeConsent?: boolean;
}

