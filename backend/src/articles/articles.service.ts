import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Article, ArticleDocument } from './schema/articles.schema.js';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { IsString, IsNotEmpty, MaxLength, MinLength } from 'class-validator';

export class CreateArticleDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(200)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  body: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(100)
  name: string;
}

export type UpdateArticleDto = Partial<CreateArticleDto>;

@Injectable()
export class ArticlesService {
  private readonly CACHE_KEY = 'articles:all';
  private readonly CACHE_TTL = 300;

  constructor(
    @InjectModel(Article.name)
    private readonly articleModel: Model<ArticleDocument>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(
    createArticleDto: CreateArticleDto,
    authorId: Types.ObjectId,
  ): Promise<ArticleDocument> {
    const createdArticle = await new this.articleModel({
      ...createArticleDto,
      authorId,
    }).save();

    await this.cacheManager.del(this.CACHE_KEY);
    return createdArticle;
  }

  async findAll(): Promise<ArticleDocument[]> {
    const cached = await this.cacheManager.get<ArticleDocument[]>(
      this.CACHE_KEY,
    );
    if (cached) {
      return cached;
    }

    const articles = await this.articleModel
      .find()
      .sort({ createdAt: -1 })
      .populate('authorId', 'displayName email')
      .exec();

    if (articles.length) {
      await this.cacheManager.set(this.CACHE_KEY, articles, this.CACHE_TTL);
    }

    return articles;
  }

  async remove(
    id: string,
    userId: Types.ObjectId,
    userRole: string,
  ): Promise<ArticleDocument | null> {
    const article = await this.articleModel.findById(id).exec();

    if (!article) {
      return null;
    }

    const isAuthor = article.authorId.equals(userId);
    const isAdmin = userRole === 'ADMIN';

    if (!isAuthor && !isAdmin) {
      throw new Error('FORBIDDEN: You can only delete your own articles');
    }

    const deletedArticle = await this.articleModel
      .findByIdAndDelete(id)
      .populate('authorId', 'displayName email')
      .exec();

    if (deletedArticle) {
      await this.cacheManager.del(this.CACHE_KEY);
    }

    return deletedArticle;
  }
}
