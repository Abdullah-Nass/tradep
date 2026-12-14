import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import type { Auth, DecodedIdToken } from 'firebase-admin/auth';

import { FIREBASE_AUTH } from '../../firebase/firebase-admin.provider.js';
import { UsersService } from '../../users/users.service.js';
import type { UserDocument } from '../../users/schemas/user.schema.js';

type AuthenticatedRequest = Request & {
  user?: UserDocument;
};

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(
    @Inject(FIREBASE_AUTH)
    private readonly firebaseAuth: Auth,
    private readonly usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const authorization = request.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedException('Missing authorization header');
    }

    const match = /^Bearer\s+(.+)$/i.exec(authorization);

    if (!match) {
      throw new UnauthorizedException('Invalid authorization format');
    }

    const idToken = match[1];

    let decodedToken: DecodedIdToken;

    try {
      decodedToken = await this.firebaseAuth.verifyIdToken(idToken, true);
    } catch (err) {
      console.log(err);
      throw new UnauthorizedException('Invalid or expired Firebase token');
    }

    const user = await this.usersService.findOrCreateFromFirebase({
      firebaseUid: decodedToken.uid,
      email: decodedToken.email,
      displayName: decodedToken.name,
    });

    request.user = user;

    return true;
  }
}
