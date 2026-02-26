import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const db = new Database("church.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT NOT NULL,
    caption TEXT
  );
  CREATE TABLE IF NOT EXISTS videos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT NOT NULL,
    title TEXT,
    description TEXT
  );
  CREATE TABLE IF NOT EXISTS daily_message (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT UNIQUE,
    message TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

app.use(express.json());

// API Routes
app.get("/api/gallery", (req, res) => {
  const images = db.prepare("SELECT * FROM gallery ORDER BY id DESC").all();
  res.json(images);
});

app.post("/api/gallery", (req, res) => {
  const { url, caption } = req.body;
  const info = db.prepare("INSERT INTO gallery (url, caption) VALUES (?, ?)").run(url, caption);
  res.json({ id: info.lastInsertRowid });
});

app.delete("/api/gallery/:id", (req, res) => {
  db.prepare("DELETE FROM gallery WHERE id = ?").run(req.params.id);
  res.sendStatus(200);
});

app.get("/api/videos", (req, res) => {
  const videos = db.prepare("SELECT * FROM videos ORDER BY id DESC").all();
  res.json(videos);
});

app.post("/api/videos", (req, res) => {
  const { url, title, description } = req.body;
  const info = db.prepare("INSERT INTO videos (url, title, description) VALUES (?, ?, ?)").run(url, title, description);
  res.json({ id: info.lastInsertRowid });
});

app.delete("/api/videos/:id", (req, res) => {
  db.prepare("DELETE FROM videos WHERE id = ?").run(req.params.id);
  res.sendStatus(200);
});

app.get("/api/daily-message", (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const message = db.prepare("SELECT message FROM daily_message WHERE date = ?").get(today) as { message: string } | undefined;
  res.json(message || { message: null });
});

app.post("/api/daily-message", (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const { message } = req.body;
  try {
    db.prepare("INSERT OR REPLACE INTO daily_message (date, message) VALUES (?, ?)").run(today, message);
    res.sendStatus(200);
  } catch (error) {
    console.error("Error saving daily message:", error);
    res.sendStatus(500);
  }
});

// Admin Auth (Simple)
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  if (password === "admin123") { // Simple hardcoded password
    res.json({ success: true, token: "fake-token" });
  } else {
    res.status(401).json({ success: false });
  }
});

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}


startServer();
