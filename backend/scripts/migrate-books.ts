import 'dotenv/config';

import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';

import {
  Book,
  BookSchema,
  BookCategory,
} from '../src/books/schemas/book.schema.js';

interface LegacyBook {
  name: string;
  image?: string;
  link: string;
  author?: string;
  'author '?: string;
}

type LegacyBooks = Record<string, Record<string, LegacyBook[]>>;

const categoryFolders: Record<string, string> = {
  mandatory: 'MandatoryBookCover',
  elective: 'OptionalBookCover',
  tenses_rule: 'TensesRuleBookCover',
};

const extensions = ['.webp', '.png', '.jpg', '.jpeg'];

function configureCloudinary() {
  const cloudName = process.env.CLOUDINARY_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Missing Cloudinary credentials');
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
}

async function findCover(
  root: string,
  category: string,
  imageName?: string,
): Promise<string | null> {
  if (!imageName) return null;

  const folder = categoryFolders[category];
  if (!folder) return null;

  const directory = path.join(root, 'static', folder);

  const candidates = path.extname(imageName)
    ? [imageName]
    : extensions.map((ext) => `${imageName}${ext}`);

  for (const filename of candidates) {
    const fullPath = path.join(directory, filename);

    try {
      await fs.access(fullPath);
      return fullPath;
    } catch {
      // Try the next extension.
    }
  }

  return null;
}

async function main() {
  const mongoUri = process.env.MONGODB_URI;
  const root = process.env.LEGACY_PROJECT_ROOT;

  if (!mongoUri || !root) {
    throw new Error('Missing MONGODB_URI or LEGACY_PROJECT_ROOT');
  }

  configureCloudinary();

  const jsonPath = path.join(root, 'templates', 'books.json');
  const content = await fs.readFile(jsonPath, 'utf8');
  const legacyBooks = JSON.parse(content) as LegacyBooks;

  await mongoose.connect(mongoUri);

  const BookModel = mongoose.model(Book.name, BookSchema);

  let processed = 0;
  let uploaded = 0;
  let failed = 0;

  try {
    for (const [category, courses] of Object.entries(legacyBooks)) {
      if (!categoryFolders[category]) {
        console.warn(`Skipping unknown category: ${category}`);
        continue;
      }

      for (const [courseCode, resources] of Object.entries(courses)) {
        for (const resource of resources) {
          try {
            const cover = await findCover(root, category, resource.image);

            if (!cover) {
              throw new Error(`Cover not found: ${resource.image}`);
            }

            const cloudinaryResult = await cloudinary.uploader.upload(cover, {
              folder: `tradep/books/${category}/${courseCode}`,
              resource_type: 'image',
              overwrite: true,
            });

            uploaded++;

            const author = resource.author ?? resource['author '];

            const authors =
              typeof author === 'string'
                ? author
                    .split('&')
                    .map((name) => name.trim())
                    .filter(Boolean)
                : [];
            const optimizedImage = cloudinary.url(cloudinaryResult.public_id, {
              quality: 'auto',
              fetch_format: 'auto',
            });
            await BookModel.updateOne(
              {
                category: category as BookCategory,
                courseCode,
                link: resource.link,
              },
              {
                $set: {
                  category: category as BookCategory,
                  courseCode,
                  name: resource.name,
                  authors,
                  image: optimizedImage,
                  link: resource.link,
                },
              },
              { upsert: true },
            );

            processed++;

            console.log(
              `[${processed}] Migrated ${courseCode}: ${resource.name}`,
            );
          } catch (error) {
            failed++;

            console.error(`Failed: ${courseCode} - ${resource.name}`, error);
          }
        }
      }
    }

    console.log('\n========== MIGRATION SUMMARY ==========');
    console.log(`Successfully migrated: ${processed}`);
    console.log(`Covers uploaded:       ${uploaded}`);
    console.log(`Failed records:        ${failed}`);
  } finally {
    await mongoose.disconnect();
  }

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error('Migration failed:', error);
  process.exitCode = 1;
});
