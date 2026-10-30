import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CatalogQueryDto {
  @ApiPropertyOptional({ example: 'Creation & Design' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ example: 'AI' })
  @IsOptional()
  @IsString()
  search?: string;
}

