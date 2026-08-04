import express from "express";
import { createPrescription, getPrescriptionByAppointment } from "../controllers/prescriptionController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorize("doctor"), createPrescription);
router.get("/:appointmentId", protect, getPrescriptionByAppointment);

export default router;
