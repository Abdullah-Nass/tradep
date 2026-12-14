import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Group, GroupDocument, GroupCategory } from './schema/groups.schema.js';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import {
  IsString,
  IsEnum,
  IsNotEmpty,
  IsUrl,
} from 'class-validator';

export class CreateGroupDto {
  @IsString()
  @IsNotEmpty()
  courseCode: string;

  @IsEnum(GroupCategory)
  category: GroupCategory;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUrl()
  link: string;
}

export type UpdateGroupDto = Partial<CreateGroupDto>;

@Injectable()
export class GroupsService {
  constructor(
    @InjectModel('Group') private readonly groupModel: Model<GroupDocument>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(createGroupDto: CreateGroupDto): Promise<GroupDocument> {
    const createdGroup = await new this.groupModel(createGroupDto).save();
    await this.cacheManager.del(this.categoryKey(createdGroup.category));
    return createdGroup;
  }

  async findAll(): Promise<GroupDocument[]> {
    return this.groupModel.find().exec();
  }

  async findByCategory(category: string): Promise<GroupDocument[]> {
    const key = this.categoryKey(category);

    const cached = await this.cacheManager.get<GroupDocument[]>(key);
    if (cached) {
      return cached;
    }

    const groups = await this.groupModel
      .find({ category: category as GroupCategory })
      .exec();

    if (groups.length) {
      await this.cacheManager.set(key, groups);
    }

    return groups;
  }

  async remove(id: string): Promise<GroupDocument | null> {
    const group = await this.groupModel.findById(id).exec();
    if (!group) {
      return null;
    }
    await this.groupModel.findByIdAndDelete(id).exec();
    await this.cacheManager.del(this.categoryKey(group.category));
    return group;
  }

  private categoryKey(category: string): string {
    return `groups:category:${category.toLowerCase()}`;
  }
}
