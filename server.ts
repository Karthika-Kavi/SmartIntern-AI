import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/companies", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/company.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.get("/api/skills", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/skill.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.get("/api/students", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/student.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.get("/api/markettrends", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/markettrends.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.get("/api/resumes", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/resume.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.get("/api/interviews", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/interview.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.get("/api/internships", async (req, res) => {
    const data = await fs.readFile(path.join(__dirname, "src/data/internship.json"), "utf-8");
    res.json(JSON.parse(data));
  });

  app.post("/api/applications", async (req, res) => {
    const application = req.body;
    console.log("New application received:", application);
    // In a real app, we would save this to a database or file
    res.status(201).json({ message: "Application submitted successfully", application });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
