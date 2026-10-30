import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class ApplyJobDto {
  @ApiProperty({ example: 'sr-ai-engineer' })
  @IsString()
  @IsNotEmpty()
  jobId: string;

  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: 'jane@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiPropertyOptional({ example: '+1 (555) 890-1234' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'https://linkedin.com/in/janedoe' })
  @IsString()
  @IsNotEmpty()
  linkedinUrl: string;

  @ApiProperty({ example: '5 Years' })
  @IsString()
  @IsNotEmpty()
  experienceYears: string;

  @ApiProperty({
    example: 'I have spent 5 years architecting enterprise AI applications and would love to contribute.',
  })
  @IsString()
  @IsNotEmpty()
  coverLetter: string;

  @ApiPropertyOptional({ example: 'https://cdn.godigitify.com/resumes/jane-resume.pdf' })
  @IsOptional()
  @IsUrl()
  resumeUrl?: string;
}

export class JobQueryDto {
  @ApiPropertyOptional({ example: 'software-engineering' })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiPropertyOptional({ example: 'Engineer' })
  @IsOptional()
  @IsString()
  search?: string;
}

