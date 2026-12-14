import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  BooksService,
  type CreateBookDto,
  type UpdateBookDto,
  type BookImageFile,
} from './books.service.js';
import type { BookDocument } from './schemas/book.schema.js';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/schemas/user.schema.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @UseGuards(FirebaseAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @UploadedFile() image: BookImageFile | undefined,
    @Body() createBookDto: CreateBookDto,
  ): Promise<BookDocument> {
    return this.booksService.create(createBookDto, image);
  }

  @Get()
  findAll(): Promise<BookDocument[]> {
    return this.booksService.findAll();
  }

  @Get(':category')
  async findByCategory(
    @Param('category') category: string,
  ): Promise<BookDocument[]> {
    const books = await this.booksService.findByCategory(category);
    if (!books.length) {
      throw new NotFoundException(`No books found in category "${category}"`);
    }
    return books;
  }

  @Delete(':id')
  @UseGuards(FirebaseAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: string): Promise<void> {
    const book = await this.booksService.remove(id);
    if (!book) {
      throw new NotFoundException(`Book with ID "${id}" not found`);
    }
  }
}
