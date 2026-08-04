import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // e.g. "Paracetamol"
    dosage: { type: String, required: true }, // e.g. "Twice Daily"
    duration: { type: String, required: true }, // e.g. "5 Days"
    notes: { type: String, default: "" },
  },
  { _id: false }
);

const prescriptionSchema = new mongoose.Schema(
  {
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    medicines: [medicineSchema],
    diagnosis: { type: String, default: "" },
    advice: { type: String, default: "" },
  },
  { timestamps: true }
);

const Prescription = mongoose.model("Prescription", prescriptionSchema);
export default Prescription;
