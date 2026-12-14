import { Controller, Get, UseGuards } from '@nestjs/common';

import { FirebaseAuthGuard } from './guards/firebase-auth.guard.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import { UserRole, type UserDocument } from '../users/schemas/user.schema.js';
import { RolesGuard } from './guards/roles.guard.js';
import { Roles } from './decorators/roles.decorator.js';

@Controller('auth')
export class AuthController {
  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  getProfile(@CurrentUser() user: UserDocument) {
    return user;
  }

  @Get('admin-test')
  @UseGuards(FirebaseAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  adminTest() {
    return {
      message: 'Welcome, administrator!',
    };
  }
}
