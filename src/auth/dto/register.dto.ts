import { IsEmail, IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  name: string;

  @IsString() @IsNotEmpty() @MaxLength(20)
  nik: string;

  @IsString() @IsNotEmpty() @MaxLength(20)
  phone: string;

  @IsEmail() @MaxLength(150)
  email: string;

  @IsString() @MinLength(6) @MaxLength(255)
  password: string;

  @IsIn(['employee', 'hr', 'finance'])
  role: 'employee' | 'hr' | 'finance';
}