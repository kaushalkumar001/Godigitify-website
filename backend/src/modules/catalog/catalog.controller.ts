import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';
import { CatalogQueryDto } from './dto/catalog-query.dto';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Products & Services Catalog')
@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'List all Godigitify products, services, and solution offerings' })
  async findAll(@Query() query: CatalogQueryDto) {
    return this.catalogService.findAll(query);
  }

  @Public()
  @Get(':slug')
  @ApiOperation({ summary: 'Get details of a specific service offering by slug' })
  async findBySlug(@Param('slug') slug: string) {
    return this.catalogService.findBySlug(slug);
  }
}

