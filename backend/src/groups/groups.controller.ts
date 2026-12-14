import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { GroupsService, type CreateGroupDto } from './groups.service.js';
import type { GroupDocument } from './schema/groups.schema.js';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/schemas/user.schema.js';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  @UseGuards(FirebaseAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async create(
    @Body() createGroupDto: CreateGroupDto,
  ): Promise<GroupDocument> {
    return this.groupsService.create(createGroupDto);
  }

  @Get()
  findAll(): Promise<GroupDocument[]> {
    return this.groupsService.findAll();
  }

  @Get('/:category')
  async findByCategory(
    @Param('category') category: string,
  ): Promise<GroupDocument[]> {
    const groups = await this.groupsService.findByCategory(category);
    if (!groups.length) {
      throw new NotFoundException(`No groups found in category "${category}"`);
    }
    return groups;
  }

  @Delete(':id')
  @UseGuards(FirebaseAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: string): Promise<void> {
    const group = await this.groupsService.remove(id);
    if (!group) {
      throw new NotFoundException(`Group with ID "${id}" not found`);
    }
  }
}
