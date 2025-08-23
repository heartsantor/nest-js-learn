// =================================================================
// FILE: src/category/entities/category.entity.ts
// =================================================================
import { Todo } from 'src/todo/entities/todo.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, unique: true })
  name: string;

  // This sets up the one-to-many relationship
  @OneToMany(() => Todo, (todo) => todo.category)
  todos: Todo[];
}
