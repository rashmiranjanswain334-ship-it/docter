import Prescription from "../models/Prescription.js";
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";

// @desc    Doctor adds a prescription for an appointment
// @route   POST /api/prescriptions
// @access  Private/Doctor
export const createPrescription = async (req, res, next) => {
  try {
    const { appointmentId, medicines, diagnosis, advice } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor || String(appointment.doctorId) !== String(doctor._id)) {
      return res.status(403).json({ message: "Not authorized to prescribe for this appointment" });
    }

    const prescription = await Prescription.create({
      appointmentId,
      doctorId: doctor._id,
      patientId: appointment.patientId,
      medicines: medicines || [],
      diagnosis: diagnosis || "",
      advice: advice || "",
    });

    appointment.prescription = prescription._id;
    await appointment.save();

    res.status(201).json({ prescription });
  } catch (error) {
    next(error);
  }
};

// @desc    Get prescription for an appointment
// @route   GET /api/prescriptions/:appointmentId
// @access  Private
export const getPrescriptionByAppointment = async (req, res, next) => {
  try {
    const prescription = await Prescription.findOne({ appointmentId: req.params.appointmentId })
      .populate("doctorId", "name specialization")
      .populate("patientId", "name");

    if (!prescription) return res.status(404).json({ message: "No prescription found for this appointment" });
    res.json({ prescription });
  } catch (error) {
    next(error);
  }
};
