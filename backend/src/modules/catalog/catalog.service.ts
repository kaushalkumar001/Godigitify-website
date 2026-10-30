import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CatalogQueryDto } from './dto/catalog-query.dto';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: CatalogQueryDto) {
    const { category, search } = query;
    const where: any = {};

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { category: { contains: search } },
      ];
    }

    const items = await this.prisma.catalogItem.findMany({
      where,
      orderBy: { createdAt: 'asc' },
    });

    return items.map((item) => ({
      ...item,
      features: item.features ? JSON.parse(item.features) : [],
    }));
  }

  async findBySlug(slug: string) {
    const item = await this.prisma.catalogItem.findUnique({
      where: { slug },
    });

    if (!item) {
      throw new NotFoundException(`Catalog service item "${slug}" not found`);
    }

    return {
      ...item,
      features: item.features ? JSON.parse(item.features) : [],
    };
  }
}

