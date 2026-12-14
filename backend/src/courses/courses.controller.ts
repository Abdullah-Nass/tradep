import { Controller, Get, Param } from '@nestjs/common';
import { CoursesService } from './courses.service.js';
import { CourseDocument } from './schemas/course.schema.js';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  findAll(): Promise<CourseDocument[]> {
    return this.coursesService.findAll();
  }

  @Get('category/:category')
  async findByCategory(
    @Param('category') category: string,
  ): Promise<CourseDocument[]> {
    return this.coursesService.findByCategory(category);
  }
}
