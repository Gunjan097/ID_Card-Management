import express from "express";
import {
  createAdmin,
  getAllAdmins,
  deleteAdmin,
  changeAdminPassword,
  superAdminGetAllSchools,
  superAdminDeleteSchool,
  superAdminChangeSchoolPassword
} from "../controllers/superAdminController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Protect all routes → Only SuperAdmin allowed

// Admin management
router.use(protect, authorizeRoles("SuperAdmin"));
router.post("/admins", createAdmin);
router.get("/admins", getAllAdmins);
router.delete("/admins/:id", deleteAdmin);
router.put("/admins/:id/change-password", changeAdminPassword);

// School management
router.get("/schools", superAdminGetAllSchools);
router.delete("/schools/:id", superAdminDeleteSchool);
router.put("/schools/:id/change-password", superAdminChangeSchoolPassword);

export default router;
