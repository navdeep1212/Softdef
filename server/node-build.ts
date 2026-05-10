import { createServer } from "./index";
import express from "express";
import path from "node:path";

const app = createServer();

// Serve static assets from the frontend build directory
app.use(express.static(path.resolve(__dirname, "../spa")));

// SPA fallback: send index.html for any unhandled route
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../spa/index.html"));
});

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
