import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';
import { Todo } from '../todo/interfaces/todo.interface';

@Injectable()
export class DatabaseService {
  dbPath = path.resolve(process.cwd(), 'src/database/data.json');

  async readDb(): Promise<Todo[]> {
    try {
      const data = await fs.readFile(this.dbPath, 'utf8');
      // Explicitly cast the parsed JSON to resolve the 'unsafe return' error.
      const todos = JSON.parse(data) as Todo[];
      return todos;
    } catch (error) {
      // Safely check the error type before accessing its properties.
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'ENOENT'
      ) {
        return [];
      }
      // If it's another kind of error, re-throw it.
      throw error;
    }
  }

  async writeDb(data: Todo[]): Promise<void> {
    await fs.writeFile(this.dbPath, JSON.stringify(data, null, 2), 'utf8');
  }
}
