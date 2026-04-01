import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import { errors } from "celebrate";

import authRoutes from "./routes/authRoutes.js";
import schoolRoutes from "./routes/schoolRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";
import { cloudinaryConfig } from "./config/cloudinary.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// security + perf
app.use(helmet());

const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const corsConfig = {
  origin: clientOrigin,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 200,
};
app.use(cors());
// app.use(cors(corsConfig));
// app.options("/api/*", cors(corsConfig)); // explicit preflight handling
app.use(compression());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.set("trust proxy", 1);

// rate limit auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
});
app.use("/api/auth", authLimiter);

cloudinaryConfig();

// routes
app.use("/api/superadmin", superAdminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/schools", schoolRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/staff", staffRoutes);

// celebrate validation errors
app.use(errors());
// global error handler
app.use(errorHandler);

export default app;
