import 'dotenv/config';
import mongoose from 'mongoose';

import { Course, CourseSchema } from '../src/courses/schemas/course.schema.js';

import { Group, GroupSchema } from '../src/groups/schema/groups.schema.js';

const GroupModel =
  mongoose.models[Group.name] || mongoose.model(Group.name, GroupSchema);

const CourseModel =
  mongoose.models[Course.name] || mongoose.model(Course.name, CourseSchema);

async function seedCourses() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/tradep',
    );

    console.log('Connected to MongoDB');

    const groups = await GroupModel.find().select('courseCode category').lean();

    // Remove duplicate course codes.
    const courses = new Map(
      groups.map(({ courseCode, category }) => [courseCode, category]),
    );

    for (const [code, category] of courses) {
      await CourseModel.updateOne(
        { code },
        { $setOnInsert: { code, category } },
        { upsert: true },
      );
    }

    console.log(`Successfully processed ${courses.size} courses.`);
  } catch (error) {
    console.error('Courses seeding failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedCourses();
