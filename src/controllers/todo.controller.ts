import TodoService from "../services/todo.service.js";
import type { Request, Response, NextFunction } from "express";

class TodoController {
  private service: TodoService;

  constructor() {
    this.service = new TodoService(); // Placeholder for user service
  }

  getAllTodos = async (req: Request, res: Response, next: NextFunction) => {
    const todos = await this.service.getAllTodos();
    res.json(todos);
  };

  createTodo = (req: Request, res: Response, next: NextFunction) => {
    const todo = this.service.createTodo(req.body);
    res.status(200).json(todo);
  };
}

export default new TodoController();
