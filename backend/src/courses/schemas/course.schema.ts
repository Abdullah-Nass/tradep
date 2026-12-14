import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CourseDocument = HydratedDocument<Course>;

export enum CourseCategory {
  MANDATORY = 'mandatory',
  ELECTIVE = 'elective',
}

@Schema({ timestamps: true })
export class Course {
  @Prop({ type: String, required: true, unique: true, trim: true })
  code: string;

  @Prop({
    type: String,
    required: true,
    enum: CourseCategory,
  })
  category: CourseCategory;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
