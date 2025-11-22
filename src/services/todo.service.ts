import TodoRepository from "../repositories/todo.repository.js";

class TodoService {
  private repo: TodoRepository;

  constructor() {
    this.repo = new TodoRepository();
  }

  createTodo(todo: any) {
    return this.repo.create(todo);
  }

  async getAllTodos() {
    const result = await this.repo.findAll();
    return result;
  }
}

export default TodoService;
