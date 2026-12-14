import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Delete,
  NotFoundException,
  ForbiddenException,
  UseGuards,
  Req,
  Param,
} from '@nestjs/common';
import {
  ArticlesService,
  type CreateArticleDto,
  type UpdateArticleDto,
} from './articles.service.js';
import { ArticleDocument } from './schema/articles.schema.js';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard.js';
import type { UserDocument } from '../users/schemas/user.schema.js';

type AuthenticatedRequest = Request & {
  user: UserDocument;
};

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @UseGuards(FirebaseAuthGuard)
  async create(
    @Body() createArticleDto: CreateArticleDto,
    @Req() request: AuthenticatedRequest,
  ): Promise<ArticleDocument> {
    const user = request.user;
    return this.articlesService.create(createArticleDto, user._id as any);
  }

  @Get()
  async findAll(): Promise<ArticleDocument[]> {
    return this.articlesService.findAll();
  }
  @Delete(':id')
  @UseGuards(FirebaseAuthGuard)
  async remove(
    @Param('id') id: string,
    @Req() request: AuthenticatedRequest,
  ): Promise<void> {
    const user = request.user;
    try {
      const article = await this.articlesService.remove(
        id,
        user._id as any,
        user.role,
      );
      if (!article) {
        throw new NotFoundException(`Article with ID "${id}" not found`);
      }
    } catch (error) {
      const err = error as Error;
      if (err.message === 'FORBIDDEN: You can only delete your own articles') {
        throw new ForbiddenException('You can only delete your own articles');
      }
      throw error;
    }
  }
}
