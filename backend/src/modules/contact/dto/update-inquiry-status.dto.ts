import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { InquiryStatus } from '@prisma/client';

export class UpdateInquiryStatusDto {
  @ApiProperty({ enum: InquiryStatus, example: InquiryStatus.IN_REVIEW })
  @IsEnum(InquiryStatus)
  status: InquiryStatus;

  @ApiPropertyOptional({ example: 'Reviewed by engineering team; scheduled intro call for Friday.' })
  @IsOptional()
  @IsString()
  notes?: string;
}

