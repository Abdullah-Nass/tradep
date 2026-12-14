import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

import { Course, CourseCategory, CourseDocument } from './schemas/course.schema.js';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {}

  async findAll(): Promise<CourseDocument[]> {
    return this.courseModel.find().sort({ code: 1 }).exec();
  }

  async findByCategory(category: string): Promise<CourseDocument[]> {
    const cacheKey = `courses:category:${category}`;
    const cached = await this.cacheManager.get<CourseDocument[]>(cacheKey);
    if (cached) {
      return cached;
    }

    const courses = await this.courseModel
      .find({ category: category as CourseCategory })
      .sort({ code: 1 })
      .exec();
    await this.cacheManager.set(cacheKey, courses, 1000 * 60 * 60);
    return courses;
  }
}
