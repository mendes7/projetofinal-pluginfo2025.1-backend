import { IsNotEmpty, IsEmail, IsInt, Min, IsUUID } from 'class-validator';

export class UserResponseDto {
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(0)
  age: number;

  @IsNotEmpty()
  role: string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}

export const SAFE_USER_SELECT = {
  id: true,
  name: true,
  email: true,
  age: true,
  role: true,
};
