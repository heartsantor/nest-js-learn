// =================================================================
// FILE: src/todo/dto/create-todo.dto.ts
// =================================================================
import {
  IsString,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
  IsUrl,
  IsInt,
} from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsUrl()
  @IsOptional()
  image?: string;

  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;

  // We now expect the ID of the category, not its name
  @IsInt()
  @IsNotEmpty()
  categoryId: number;
}
