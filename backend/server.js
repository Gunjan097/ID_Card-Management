import dotenv from "dotenv";
dotenv.config();
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import app from "./app.js";
import { sequelize } from "./models/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;

// Serve static uploads (if any local)
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("Postgres connected & models synced");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Unable to start server:", err);
    process.exit(1);
  }
};

start();
