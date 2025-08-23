// =================================================================
// FILE: src/todo/dto/create-todo.dto.ts
// =================================================================
import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

// Ensure the 'export' keyword is here
export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;
}
