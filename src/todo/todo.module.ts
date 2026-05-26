import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: 'gizliAnahtar',
    }),
  ],
  controllers: [TodoController],
  providers: [TodoService],
})
export class TodoModule {}