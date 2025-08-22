import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { DatabaseService } from '../database/database.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './interfaces/todo.interface';

@Injectable()
export class TodoService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAll(): Promise<Todo[]> {
    return this.databaseService.readDb();
  }

  async findOne(id: string): Promise<Todo> {
    const todos = await this.databaseService.readDb();
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
      throw new NotFoundException(`Todo with ID "${id}" not found.`);
    }
    return todo;
  }

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todos = await this.databaseService.readDb();
    const newTodo: Todo = {
      id: uuidv4(),
      ...createTodoDto,
      completed: false,
    };
    todos.push(newTodo);
    await this.databaseService.writeDb(todos);
    return newTodo;
  }

  async update(id: string, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todos = await this.databaseService.readDb();
    const todoIndex = todos.findIndex((t) => t.id === id);
    if (todoIndex === -1) {
      throw new NotFoundException(`Todo with ID "${id}" not found.`);
    }
    const updatedTodo = { ...todos[todoIndex], ...updateTodoDto };
    todos[todoIndex] = updatedTodo;
    await this.databaseService.writeDb(todos);
    return updatedTodo;
  }

  async remove(id: string): Promise<{ message: string }> {
    let todos = await this.databaseService.readDb();
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === initialLength) {
      throw new NotFoundException(`Todo with ID "${id}" not found.`);
    }
    await this.databaseService.writeDb(todos);
    return { message: `Todo with ID "${id}" successfully deleted.` };
  }
}
