import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookDocument = HydratedDocument<Book>;

export enum BookCategory {
  MANDATORY = 'mandatory',
  ELECTIVE = 'elective',
  TENSES_RULE = 'tenses_rule',
}

@Schema({ timestamps: true })
export class Book {
  @Prop({ type: String, mandatory: true, trim: true })
  courseCode: string;

  @Prop({ type: String, mandatory: true, enum: BookCategory })
  category: BookCategory;

  @Prop({ type: String, mandatory: true, trim: true })
  name: string;

  @Prop({ type: [String], default: [] })
  authors: string[];

  @Prop({ type: String, trim: true })
  image?: string;

  @Prop({ type: String, mandatory: true, trim: true })
  link: string;
}

export const BookSchema = SchemaFactory.createForClass(Book);
