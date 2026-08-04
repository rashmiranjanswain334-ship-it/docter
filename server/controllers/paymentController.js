import crypto from "crypto";
import getRazorpayInstance from "../utils/razorpay.js";
import Payment from "../models/Payment.js";
import Appointment from "../models/Appointment.js";

// @desc    Create a Razorpay order (Test Mode) for an appointment
// @route   POST /api/payments/create-order
// @access  Private/Patient
export const createOrder = async (req, res, next) => {
  try {
    const { appointmentId } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    if (String(appointment.patientId) !== String(req.user._id)) {
      return res.status(403).json({ message: "Not authorized for this appointment" });
    }

    const amountInPaise = appointment.fees * 100;

    const order = await getRazorpayInstance().orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${appointment._id}`,
      notes: { appointmentId: String(appointment._id) },
    });

    await Payment.create({
      appointmentId: appointment._id,
      razorpayOrderId: order.id,
      amount: appointment.fees,
      status: "Created",
    });

    res.status(201).json({
      order,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify Razorpay payment signature and confirm appointment
// @route   POST /api/payments/verify
// @access  Private/Patient
export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, appointmentId } = req.body;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;

    const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });
    if (!payment) return res.status(404).json({ message: "Payment record not found" });

    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.status = isValid ? "Success" : "Failed";
    await payment.save();

    if (isValid) {
      await Appointment.findByIdAndUpdate(appointmentId || payment.appointmentId, {
        paymentStatus: "Paid",
      });
    }

    res.json({ success: isValid, payment });
  } catch (error) {
    next(error);
  }
};
