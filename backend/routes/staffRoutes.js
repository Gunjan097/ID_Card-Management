import express from "express";
import { upload } from "../middlewares/uploadMiddleware.js";
import {
  addStaff,
  getStaffBySchool,
  updateStaff,
  deleteStaff,
  deleteBulkStaff,
  getStaffById
} from "../controllers/staffController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.single("image"), addStaff);      // Add staff
router.get("/", protect, getStaffBySchool);
router.get("/:id", protect, getStaffById);                        // Get staff by ID
router.put("/:id", protect, upload.single("image"), updateStaff); // Update staff
router.delete("/:id", protect, deleteStaff);                      // Delete one staff
router.delete("/", protect, deleteBulkStaff);                     // Delete multiple staff

export default router;
