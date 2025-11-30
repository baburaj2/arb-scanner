import express from "express";
import cors from "cors";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// API example
app.get("/api/status", (req, res) => {
  res.json({ status: "Arbitrage Scanner Running" });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
