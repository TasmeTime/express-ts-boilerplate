import { configDotenv } from "dotenv";
import express, { Application, Request, Response } from "express";
configDotenv();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Root route
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, Express + TypeScript!");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
