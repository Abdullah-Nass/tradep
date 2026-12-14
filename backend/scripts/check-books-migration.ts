import 'dotenv/config';

import fs from 'node:fs/promises';
import path from 'node:path';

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
      // Continue checking extensions.
    }
  }

  return null;
}

async function main() {
  const root = process.env.LEGACY_PROJECT_ROOT;

  if (!root) {
    throw new Error('LEGACY_PROJECT_ROOT is missing from .env');
  }

  const jsonPath = path.join(root, 'templates', 'books.json');

  const content = await fs.readFile(jsonPath, 'utf8');
  const books = JSON.parse(content) as LegacyBooks;

  let totalBooks = 0;
  let foundCovers = 0;
  let missingCovers = 0;
  let missingFields = 0;

  const missingFiles: string[] = [];

  console.log('\nChecking TraDep book migration...\n');

  for (const [category, courses] of Object.entries(books)) {
    if (!categoryFolders[category]) {
      console.warn(`Unknown category: ${category}`);
      continue;
    }

    for (const [courseCode, resources] of Object.entries(courses)) {
      for (const resource of resources) {
        totalBooks++;

        if (!resource.name || !resource.link) {
          missingFields++;
          console.warn(`Missing name/link: ${courseCode}`);
        }

        const cover = await findCover(root, category, resource.image);

        if (cover) {
          foundCovers++;
        } else {
          missingCovers++;
          missingFiles.push(
            `${category}/${courseCode}/${resource.image ?? '(no image)'}`,
          );
        }
      }
    }
  }

  console.log('========== MIGRATION REPORT ==========');
  console.log(`Total books:       ${totalBooks}`);
  console.log(`Found covers:      ${foundCovers}`);
  console.log(`Missing covers:    ${missingCovers}`);
  console.log(`Missing fields:    ${missingFields}`);

  if (missingFiles.length) {
    console.log('\nMissing cover files:');

    for (const file of missingFiles) {
      console.log(`- ${file}`);
    }
  }

  console.log(
    '\nDry run complete. No files uploaded or database changes made.',
  );
}

main().catch((error) => {
  console.error('Migration check failed:', error);
  process.exitCode = 1;
});
