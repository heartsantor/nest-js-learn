// =================================================================
// FILE: src/todo/todo.service.ts
// This is the corrected version that properly handles category assignment.
// =================================================================
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';
import { Category } from '../category/entities/category.entity';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
    // You must also inject the Category repository to find categories
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const { categoryId, ...todoData } = createTodoDto;

    // 1. Find the category by its ID
    const category = await this.categoryRepository.findOne({
      where: { id: categoryId },
    });
    if (!category) {
      throw new NotFoundException(`Category with ID #${categoryId} not found`);
    }

    // 2. Create a new todo and assign the found category object
    const newTodo = this.todoRepository.create({
      ...todoData,
      category, // Assign the full category object here
    });

    // 3. Save the new todo
    return this.todoRepository.save(newTodo);
  }

  async findAll(): Promise<Todo[]> {
    // Use { relations: ['category'] } if you ever turn off 'eager' loading in the entity
    return this.todoRepository.find();
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`);
    }
    return todo;
  }

  async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.findOne(id);
    const { categoryId, ...todoData } = updateTodoDto;

    // If a new categoryId is provided, find and update the category
    if (categoryId) {
      const category = await this.categoryRepository.findOne({
        where: { id: categoryId },
      });
      if (!category) {
        throw new NotFoundException(
          `Category with ID #${categoryId} not found`,
        );
      }
      todo.category = category;
    }

    // Update the rest of the todo data
    Object.assign(todo, todoData);
    return this.todoRepository.save(todo);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const result = await this.todoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Todo with ID #${id} not found`);
    }
    return { deleted: true, id };
  }
}
