import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TodoService {
  constructor(private prisma: PrismaService) {}

  async create(title: string, userId: number) {
    const todo = await this.prisma.todo.create({
      data: {
        title,
        userId,
      },
    });

    return todo;
  }

  async findAll(userId: number) {
    return this.prisma.todo.findMany({
      where: {
        userId,
      },
    });
  }

  async update(
    id: number,
    completed: boolean,
    userId: number,
  ) {

    const todo = await this.prisma.todo.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!todo) {
      throw new NotFoundException(
        'Todo bulunamadı',
      );
    }

    return this.prisma.todo.update({
      where: {
        id,
      },
      data: {
        completed,
      },
    });
  }

  async delete(id: number, userId: number) {

    const todo = await this.prisma.todo.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!todo) {
      throw new NotFoundException(
        'Todo bulunamadı',
      );
    }

    return this.prisma.todo.delete({
      where: {
        id,
      },
    });
  }
}