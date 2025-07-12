import { IsNotEmpty, IsEmail, IsInt, Min } from 'class-validator';

export class CreateUserBody {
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
