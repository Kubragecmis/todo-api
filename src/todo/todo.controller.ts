import {
  Body,
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';

import { TodoService } from './todo.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';
import { CreateTodoDto } from './create-todo.dto';
import { UpdateTodoDto } from './update-todo.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Todo')
@ApiBearerAuth()
@Controller('todo')
export class TodoController {
  constructor(private todoService: TodoService) {}

  @UseGuards(JwtGuard)
  @Post()
  create(@Body() body: CreateTodoDto, @Req() req: any) {
    return this.todoService.create(body.title, req.user.sub);
  }

  @UseGuards(JwtGuard)
  @Get()
  findAll(@Req() req: any) {
    return this.todoService.findAll(req.user.sub);
  }

  @UseGuards(JwtGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: UpdateTodoDto,
    @Req() req: any,
  ) {
    return this.todoService.update(
      Number(id),
      body.completed,
      req.user.sub,
    );
  }

  @UseGuards(JwtGuard)
  @Delete(':id')
  delete(@Param('id') id: string, @Req() req: any) {
    return this.todoService.delete(Number(id), req.user.sub);
  }
}