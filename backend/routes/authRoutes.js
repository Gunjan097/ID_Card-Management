import express from "express";
import { superadminLogin, createAdmin, adminLogin, schoolLogin } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginValidator, createAdminValidator } from "../validations/authValidation.js";

const router = express.Router();

// Super Admin Routes
router.post("/superadminLogin", loginValidator, asyncHandler(superadminLogin));

router.post("/create-admin", protect, createAdminValidator, asyncHandler(createAdmin));

// Admin Login
router.post("/admin-login", loginValidator, asyncHandler(adminLogin));

// School Login
router.post("/schoolLogin", loginValidator, asyncHandler(schoolLogin));

export default router;
