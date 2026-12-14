import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type GroupDocument = HydratedDocument<Group>;

export enum GroupCategory {
  MANDATORY = 'mandatory',
  ELECTIVE = 'elective',
}

@Schema({ timestamps: true })
export class Group {
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: String, required: true, trim: true })
  link: string;

  @Prop({ type: String, required: true, enum: GroupCategory })
  category: GroupCategory;

  @Prop({ type: String, required: true, trim: true })
  courseCode: string;
}

export const GroupSchema = SchemaFactory.createForClass(Group);

GroupSchema.index({ courseCode: 1, name: 1 }, { unique: true });
