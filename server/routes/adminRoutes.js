import express from "express";
import { getAllPatients, getDashboardStats } from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/patients", protect, authorize("admin"), getAllPatients);
router.get("/stats", protect, authorize("admin"), getDashboardStats);

export default router;
