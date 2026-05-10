import express, { type Express } from "express";

export function createServer(): Express {
  const app = express();
  
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  app.get("/api/ping", (req, res) => {
    res.json({ message: "pong" });
  });

  app.get("/api/demo", (req, res) => {
    res.json({ message: "demo" });
  });

  return app;
}
