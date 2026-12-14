import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, UserDocument, UserRole } from './schemas/user.schema.js';

interface FirebaseProfile {
  firebaseUid: string;
  email?: string;
  displayName?: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async findByFirebaseUid(firebaseUid: string) {
    return this.userModel.findOne({ firebaseUid }).exec();
  }

  async findOrCreateFromFirebase(profile: FirebaseProfile) {
    const { firebaseUid, email, displayName } = profile;

    return this.userModel
      .findOneAndUpdate(
        { firebaseUid },
        {
          $setOnInsert: {
            firebaseUid,
            ...(email ? { email } : {}),
            ...(displayName ? { displayName } : {}),
            role: UserRole.USER,
          },
        },
        {
          upsert: true,
          returnDocument: 'after',
          runValidators: true,
        },
      )
      .exec();
  }
}
