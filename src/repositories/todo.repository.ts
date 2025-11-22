import type { CreateTodoDto } from "#dtos/create-todo.dto.js";
import { PrismaClient } from "@prisma/client";

class TodoRepository {
  private todoList: Array<CreateTodoDto> = [];
  private client: PrismaClient;

  constructor() {
    this.client = new PrismaClient();
  }

  create(dto: CreateTodoDto) {
    const user = { id: this.todoList.length + 1, ...dto };
    this.todoList = [...this.todoList, user];
    return user;
  }

  async findAll() {
    return await this.client.todo.findMany();
  }
}

export default TodoRepository;
