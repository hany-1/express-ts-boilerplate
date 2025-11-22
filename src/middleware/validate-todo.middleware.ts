import type { Request, Response, NextFunction } from "express";

export default function validateTodo(req: Request, res: Response, next: NextFunction) {
  const { title, description, completed, expiredAt } = req.body;

  // perform some other checking also here,
  // type check, object check, null check etc.
  // but for simplicity, I will just check for null here
  if (!title || !expiredAt) {
    return res.status(400).json({ error: "title and due date are required" });
  }

  next();
}
