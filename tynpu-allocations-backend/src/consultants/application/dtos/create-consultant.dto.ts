import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateConsultantDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}
