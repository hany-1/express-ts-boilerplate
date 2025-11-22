import type { Request, Response, NextFunction } from "express";

export default function logRequest(req: Request, res: Response, next: NextFunction) {
  // log incoming request method and url
  console.log(`Request received: ${req.method} ${req.url}`);
  next();
}
