import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateJobDto {
  @ApiProperty({ example: 'Senior AI & Full-Stack Engineer' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'software-engineering' })
  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @ApiProperty({ example: 'Software Engineering / AI' })
  @IsString()
  @IsNotEmpty()
  categoryName: string;

  @ApiProperty({ example: 'Remote / Hybrid' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiPropertyOptional({ example: 'Full-Time' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiProperty({ example: '5+ Years' })
  @IsString()
  @IsNotEmpty()
  experience: string;

  @ApiProperty({
    example: 'Architect and deploy LLM agents, vector retrieval pipelines, and Next.js applications.',
  })
  @IsString()
  @IsNotEmpty()
  summary: string;

  @ApiProperty({
    example: ['Design high-throughput TypeScript microservices', 'Integrate LangChain and vector DBs'],
  })
  @IsArray()
  responsibilities: string[];

  @ApiProperty({
    example: ['5+ years React and Node.js', 'Proven AI/LLM experience'],
  })
  @IsArray()
  requirements: string[];
}

