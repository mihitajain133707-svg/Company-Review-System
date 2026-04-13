import cors from "cors";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "dotenv";
import routes from "./routes/index.js";
import { initDb } from "./db.js";

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

config();

initDb(process.env.MONGO_URI)
  .then(() => {
    console.log("Database connected successfully.");
  })
  .catch((err) => {
    console.error("Error in database connection", err.message);
  });

const corsOption = {
  origin: true,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  exposedHeaders: ["x-auth-token", "authorization"],
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve from /tmp if on Vercel, else public/uploads
const uploadDir = process.env.VERCEL ? "/tmp" : path.join(__dirname, "../", "public/uploads");
app.use(express.static(uploadDir));
app.use(cors(corsOption));
app.use("/api/v1", routes);

export default app;
