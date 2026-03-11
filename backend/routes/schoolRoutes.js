import express from "express";
import { createSchool, getAllSchools, deleteSchool , changeSchoolPassword } from "../controllers/schoolController.js";

import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import { checkManageSchoolsPermission } from "../middlewares/permissionMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createSchoolValidator } from "../validations/schoolValidation.js";

const router = express.Router();

// All routes are protected and need school management permission
router.post("/", protect, adminOnly, checkManageSchoolsPermission, createSchoolValidator, asyncHandler(createSchool));
router.get("/", protect, adminOnly, checkManageSchoolsPermission, asyncHandler(getAllSchools));
router.delete("/:id", protect, adminOnly, checkManageSchoolsPermission, asyncHandler(deleteSchool));

router.put(
  "/:id/change-password",
  protect,
  adminOnly,
  checkManageSchoolsPermission,
  asyncHandler(changeSchoolPassword)
);

export default router;
