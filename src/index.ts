import express from "express";
import logRequest from "./middleware/log-request.middleware.js";
import todoRoutes from "./routes/todo.routes.js";

const app = express();
app.use(express.json());

app.get("/", logRequest, (req, res) => {
  res.send("Hello World!");
});
app.use("/todos", logRequest, todoRoutes);

export default app;
