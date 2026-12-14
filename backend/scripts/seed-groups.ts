import 'dotenv/config';
import mongoose from 'mongoose';

import {
  Group,
  GroupCategory,
  GroupSchema,
} from '../src/groups/schema/groups.schema.js';

const GroupModel =
  mongoose.models[Group.name] || mongoose.model(Group.name, GroupSchema);

const mandatoryCourses = [
  'TRA101',
  'TRA102',
  'TRA104',
  'TRA105',
  'TRA202',
  'TRA208',
  'TRA210',
  'TRA230',
  'TRA232',
  'TRA241',
  'TRA320',
  'TRA206',
  'TRA311',
  'TRA330',
  'TRA331',
  'TRA332',
  'TRA333',
  'TRA334',
  'TRA335',
  'TRA430',
  'TRA431',
  'TRA439',
];

const electiveCourses = [
  'TRA312',
  'TRA321',
  'TRA433',
  'TRA412',
  'TRA340',
  'TRA438',
  'TRA435',
];

function createFakeGroups(courseCode: string, category: GroupCategory) {
  return [1, 2].map((number) => ({
    name: `Group ${number}`,
    link: `https://example.com/groups/${courseCode}/${number}`,
    category,
    courseCode,
  }));
}

async function seedGroups() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/tradep',
    );

    const groups = [
      ...mandatoryCourses.flatMap((courseCode) =>
        createFakeGroups(courseCode, GroupCategory.MANDATORY),
      ),
      ...electiveCourses.flatMap((courseCode) =>
        createFakeGroups(courseCode, GroupCategory.ELECTIVE),
      ),
    ];

    // Replace existing fake/old group data.
    await GroupModel.deleteMany({});

    await GroupModel.insertMany(groups);

    console.log(`Successfully seeded ${groups.length} groups.`);
  } catch (error) {
    console.error('Groups seeding failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedGroups();
