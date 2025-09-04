import { IsString, IsNotEmpty, IsEmail, Matches, IsIn } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^\d{16}$/, { message: 'NIK harus 16 digit' })
  nik: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsNotEmpty()
@IsString()
@IsIn(['employee', 'hr', 'finance'])
role: 'employee' | 'hr' | 'finance';
}
