import { Category } from 'src/category/entities/category.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  title: string;

  @Column('text')
  description: string;

  @Column({ nullable: true })
  image: string;

  @Column({ default: false })
  isCompleted: boolean;

  @ManyToOne(() => Category, (category) => category.todos, { eager: true })
  category: Category;

  @CreateDateColumn()
  createdAt: Date;
}
