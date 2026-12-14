import { Module } from '@nestjs/common';
import {
  firebaseAdminProvider,
  FIREBASE_AUTH,
} from './firebase-admin.provider.js';

@Module({
  providers: [firebaseAdminProvider],
  exports: [FIREBASE_AUTH],
})
export class FirebaseModule {}
