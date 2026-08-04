import express from "express";
import {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctorController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.post("/", protect, authorize("admin"), upload.single("profileImage"), createDoctor);
router.put("/:id", protect, authorize("admin", "doctor"), upload.single("profileImage"), updateDoctor);
router.delete("/:id", protect, authorize("admin"), deleteDoctor);

export default router;
