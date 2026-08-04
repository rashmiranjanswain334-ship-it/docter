import mongoose from "mongoose";

const slotSchema = new mongoose.Schema(
  {
    day: { type: String, required: true }, // e.g. "Monday"
    times: [{ type: String, required: true }], // e.g. ["10:00 AM", "10:30 AM"]
  },
  { _id: false }
);

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    specialization: {
      type: String,
      required: true,
      enum: [
        "Cardiology",
        "Dentist",
        "Neurologist",
        "Orthopedic",
        "General Physician",
        "Dermatologist",
        "Pediatrician",
        "Gynecologist",
      ],
    },
    // Extra keywords so searches like "heart" -> Cardiology, "teeth" -> Dentist work
    searchTags: [{ type: String, lowercase: true, trim: true }],
    experience: { type: Number, default: 0 }, // years
    fees: { type: Number, required: true, default: 500 },
    hospital: { type: String, default: "" },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    about: { type: String, default: "" },
    profileImage: { type: String, default: "" },
    availableSlots: [slotSchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

doctorSchema.index({ name: "text", specialization: "text", searchTags: "text" });

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
