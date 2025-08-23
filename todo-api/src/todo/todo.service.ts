// =================================================================
// FILE: src/todo/todo.service.ts
// This version uses the repository correctly and expects a 'number' for the ID.
// =================================================================
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    // Use the repository to create an entity instance
    const newTodo = this.todoRepository.create(createTodoDto);
    return this.todoRepository.save(newTodo);
  }

  async findAll(): Promise<Todo[]> {
    return this.todoRepository.find();
  }

  // Expects 'id' to be a number, which matches the controller
  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`);
    }
    return todo;
  }

  // Expects 'id' to be a number
  async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.findOne(id); // Reuses findOne to handle not found case
    Object.assign(todo, updateTodoDto);
    return this.todoRepository.save(todo);
  }

  // Expects 'id' to be a number
  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const result = await this.todoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Todo with ID #${id} not found`);
    }
    return { deleted: true, id };
  }
}
