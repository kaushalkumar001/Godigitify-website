import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({ example: 'Apex Fitness Studio', description: 'Name of the website/project' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Bookings & Appointments',
    description: 'Selected primary business goal (from Onboarding step 1)',
  })
  @IsString()
  @IsNotEmpty()
  goal: string;

  @ApiProperty({
    example: 'balance-wellness',
    description: 'Chosen template design identifier (from Onboarding step 2)',
  })
  @IsString()
  @IsNotEmpty()
  template: string;

  @ApiProperty({
    example: 'apexfitness',
    description: 'Requested subdomain under godigitify.app (letters, numbers, hyphens)',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9-]+$/, {
    message: 'Subdomain must contain only lowercase alphanumeric characters and hyphens',
  })
  subdomain: string;

  @ApiPropertyOptional({ example: 'https://apexfitness.com' })
  @IsOptional()
  @IsString()
  customDomain?: string;

  @ApiPropertyOptional({ description: 'JSON metadata string containing theme and tokens' })
  @IsOptional()
  @IsString()
  config?: string;
}

