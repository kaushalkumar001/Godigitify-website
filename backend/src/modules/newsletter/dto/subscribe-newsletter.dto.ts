import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class SubscribeNewsletterDto {
  @ApiProperty({ example: 'innovator@enterprise.io', description: 'Subscriber email address' })
  @IsEmail({}, { message: 'A valid email address is required' })
  @IsNotEmpty()
  email: string;

  @ApiPropertyOptional({ example: 'footer', description: 'Source channel / component of signup' })
  @IsOptional()
  @IsString()
  source?: string;
}

export class UnsubscribeNewsletterDto {
  @ApiProperty({ example: 'innovator@enterprise.io' })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}

