import express from "express";
import { createOrder, verifyPayment } from "../controllers/paymentController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create-order", protect, authorize("patient"), createOrder);
router.post("/verify", protect, authorize("patient"), verifyPayment);

export default router;
