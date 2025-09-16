import express from "express";
import { superadminLogin, createAdmin, adminLogin, schoolLogin } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Super Admin Routes
router.post("/superadminLogin", superadminLogin);

router.post("/create-admin", protect, createAdmin);

// Admin Login
router.post("/admin-login", adminLogin);

// School Login
router.post("/schoolLogin", schoolLogin);

export default router;
