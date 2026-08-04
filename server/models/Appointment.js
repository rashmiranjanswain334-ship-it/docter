import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    date: { type: String, required: true }, // "2026-07-26"
    time: { type: String, required: true }, // "11:30 AM"
    reason: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Rejected", "Completed", "Cancelled"],
      default: "Pending",
    },
    paymentStatus: {
      type: String,
      enum: ["Unpaid", "Paid", "Refunded"],
      default: "Unpaid",
    },
    fees: { type: Number, required: true },
    prescription: { type: mongoose.Schema.Types.ObjectId, ref: "Prescription" },
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
