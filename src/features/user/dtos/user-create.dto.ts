import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsInt, Min, IsString } from 'class-validator';
import { IsEmailField } from '../../../common/decorators/email.decorator';
import { IsPassword } from '../../../common/decorators/password.decorator';

export class CreateUserDto {
  @ApiProperty({
    description: 'User full name',
    example: 'Example Name',
    required: true,
  })
  @IsNotEmpty()
  name: string;

  @IsEmailField()
  email: string;

  @ApiProperty({
    description: 'User age (must be a positive integer)',
    example: 25,
    minimum: 0,
    required: true,
  })
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  age: number;

  @IsPassword()
  password: string;

  @ApiProperty({
    description: 'Url of image',
    example: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
    required: true,
  })
  @IsString()
  image: string;
}
