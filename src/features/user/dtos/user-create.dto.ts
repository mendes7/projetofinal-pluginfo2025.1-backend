import { IsNotEmpty, IsEmail, IsInt, Min } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(0)
  age: number;

  @IsNotEmpty()
  password: string;
}
