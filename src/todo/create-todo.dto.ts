import {
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateTodoDto {

  @IsString({
    message: 'Todo metin olmalıdır',
  })

  @IsNotEmpty({
    message: 'Todo boş olamaz',
  })

  @MinLength(3, {
    message: 'Todo en az 3 karakter olmalı',
  })

  title!: string;
}