import { User } from '@prisma/client';

export abstract class UserIRepository {
  abstract create(
    name: string,
    email: string,
    password: string,
    age: number,
  ): Promise<void>;
  abstract findByEmail(email: string): Promise<User | null>;
}
