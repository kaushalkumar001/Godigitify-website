import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@godigitify.com', description: 'User registered email' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'GodigitifyAdmin2026!', description: 'User account password' })
  @IsString()
  @IsNotEmpty()
  password: string;
}

