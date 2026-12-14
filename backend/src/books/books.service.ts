import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';
import { Book, BookDocument, BookCategory } from './schemas/book.schema.js';
import {
  IsString,
  IsEnum,
  IsOptional,
  IsArray,
  IsUrl,
  IsNotEmpty,
} from 'class-validator';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

export interface BookImageFile {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
}

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  courseCode: string;

  @IsEnum(BookCategory)
  category: BookCategory;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  authors?: string[];

  @IsOptional()
  @IsUrl()
  image?: string;

  @IsUrl()
  link: string;
}

export type UpdateBookDto = Partial<CreateBookDto>;

@Injectable()
export class BooksService {
  constructor(
    @InjectModel('Book') private readonly bookModel: Model<BookDocument>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly configService: ConfigService,
  ) {
    const cloudName = this.configService.get<string>('CLOUDINARY_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_SECRET');

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error(
        'Cloudinary is not configured: set CLOUDINARY_NAME, CLOUDINARY_API_KEY and CLOUDINARY_SECRET.',
      );
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });
  }

  private categoryKey(category: string): string {
    return `books:category:${category.toLowerCase()}`;
  }

  async create(
    createBookDto: CreateBookDto,
    image?: BookImageFile,
  ): Promise<BookDocument> {
    // An uploaded image file always wins: upload it and store the Cloudinary URL.
    if (image) {
      const folder = `tradep/books/${createBookDto.category}/${createBookDto.courseCode}`;
      createBookDto.image = await this.uploadImageToCloudinary(image, folder);
    } else if (typeof createBookDto.image !== 'string') {
      // `image` arrived from the request body as a non-string (e.g. an object
      // `{}` instead of a URL string). Mongoose can't cast it to a string, so
      // drop it rather than crashing validation on an optional field.
      delete createBookDto.image;
    }

    const createdBook = await new this.bookModel(createBookDto).save();
    await this.cacheManager.del(this.categoryKey(createdBook.category));
    return createdBook;
  }

  async findAll(): Promise<BookDocument[]> {
    return this.bookModel.find().exec();
  }

  async findByCategory(category: string): Promise<BookDocument[]> {
    const key = this.categoryKey(category);

    const cached = await this.cacheManager.get<BookDocument[]>(key);
    if (cached) {
      return cached;
    }

    const books = await this.bookModel
      .find({ category: category as BookCategory })
      .exec();

    if (books.length) {
      await this.cacheManager.set(key, books);
    }

    return books;
  }

  async remove(id: string): Promise<BookDocument | null> {
    const book = await this.bookModel.findById(id).exec();
    if (!book) {
      return null;
    }
    await this.bookModel.findByIdAndDelete(id).exec();
    if (book.image) {
      await this.deleteImageFromCloudinary(book.image);
    }
    await this.cacheManager.del(this.categoryKey(book.category));
    return book;
  }

  private async deleteImageFromCloudinary(imageUrl: string): Promise<void> {
    try {
      const url = new URL(imageUrl);
      const segments = url.pathname.split('/');
      const uploadIndex = segments.indexOf('upload');
      if (uploadIndex === -1) {
        return;
      }

      let publicIdParts = segments.slice(uploadIndex + 1);

      if (publicIdParts[0] && /^v\d+$/.test(publicIdParts[0])) {
        publicIdParts = publicIdParts.slice(1);
      }

      if (publicIdParts.length === 0) {
        return;
      }

      // Strip the file extension to get the public_id
      const publicId = publicIdParts.join('/').replace(/\.[^/.]+$/, '');

      await new Promise<void>((resolve, reject) => {
        cloudinary.uploader.destroy(publicId, (error) => {
          if (error) {
            return reject(error);
          }
          resolve();
        });
      });
    } catch (err) {
      console.error(`Failed to delete image from Cloudinary: ${imageUrl}`, err);
    }
  }

  private async uploadImageToCloudinary(
    image: BookImageFile,
    folder: string,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          folder,
        },
        (error, result) => {
          if (error || !result?.secure_url) {
            return reject(
              error ?? new Error('Cloudinary upload returned no secure URL'),
            );
          }
          resolve(result.secure_url);
        },
      );

      uploadStream.on('error', reject);
      Readable.from([image.buffer]).pipe(uploadStream);
    });
  }
}
