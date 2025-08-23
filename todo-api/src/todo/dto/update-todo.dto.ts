// =================================================================
// FILE: src/todo/dto/update-todo.dto.ts
// =================================================================
import { IsString, IsOptional, IsBoolean, IsUrl, IsInt } from 'class-validator';

export class UpdateTodoDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUrl()
  @IsOptional()
  image?: string;

  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;

  @IsInt()
  @IsOptional()
  categoryId?: number;
}
