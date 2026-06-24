import "dotenv/config";
import express from "express";
import path from "path";
import { dirname } from "path";
import { fileURLToPath } from "url";
import courseRoutes from "./routes/courseRoutes.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api", courseRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Unexpected server error" });
});

app.listen(PORT, () => {
  console.log(`Course Management running at http://localhost:${PORT}`);
});
