import app from "./index.js";

const PORT = process.env.PORT ?? 8000;

app.listen(PORT, () => {
  console.log(`Server is now running on port ${PORT}`);
});
