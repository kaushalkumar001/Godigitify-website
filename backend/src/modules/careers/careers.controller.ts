import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CareersService } from './careers.service';
import { CreateJobDto } from './dto/create-job.dto';
import { ApplyJobDto, JobQueryDto } from './dto/apply-job.dto';
import { Public } from '../../common/decorators/public.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Careers & Opportunities')
@Controller('careers')
export class CareersController {
  constructor(private readonly careersService: CareersService) {}

  @Public()
  @Get('jobs')
  @ApiOperation({ summary: 'List all open positions at Godigitify' })
  async findAllJobs(@Query() query: JobQueryDto) {
    return this.careersService.findAllJobs(query);
  }

  @Public()
  @Get('jobs/:id')
  @ApiOperation({ summary: 'Get details of a specific job opening' })
  async findOneJob(@Param('id') id: string) {
    return this.careersService.findOneJob(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post('jobs')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publish a new job opening (Admin only)' })
  async createJob(@Body() dto: CreateJobDto) {
    return this.careersService.createJob(dto);
  }

  @Public()
  @Post('apply')
  @ApiOperation({ summary: 'Submit direct application / candidate profile for a job opening' })
  @ApiResponse({ status: 201, description: 'Application submitted successfully' })
  async apply(@Body() dto: ApplyJobDto) {
    return this.careersService.apply(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('applications')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List all received job applications (Admin only)' })
  async findAllApplications() {
    return this.careersService.findAllApplications();
  }
}

