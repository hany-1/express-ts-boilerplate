import { Router } from "express";
import TodoController from "../controllers/todo.controller.js";

const router = Router();
const controller = TodoController;

router.post("/", controller.createTodo);
router.get("/", controller.getAllTodos);

export default router;
