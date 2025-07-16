import { IsEmail, IsOptional, IsString, IsUUID } from 'class-validator';

export class UserSearchDto {
  @IsUUID(4, { message: 'Invalid UUID format' })
  @IsOptional()
  id?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  state?: string;
}
