import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import { sendEmail, appointmentConfirmedTemplate } from "../utils/sendEmail.js";

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private/Patient
export const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, time, reason } = req.body;

    if (!doctorId || !date || !time) {
      return res.status(400).json({ message: "doctorId, date and time are required" });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    // Prevent double-booking the same doctor/date/time slot
    const clash = await Appointment.findOne({
      doctorId,
      date,
      time,
      status: { $in: ["Pending", "Confirmed"] },
    });
    if (clash) {
      return res.status(409).json({ message: "This slot is already booked. Please choose another." });
    }

    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId,
      date,
      time,
      reason: reason || "",
      fees: doctor.fees,
    });

    res.status(201).json({ appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Get appointments (role-based scope)
// @route   GET /api/appointments
// @access  Private
export const getAppointments = async (req, res, next) => {
  try {
    const { status, date } = req.query;
    const query = {};

    if (req.user.role === "patient") {
      query.patientId = req.user._id;
    } else if (req.user.role === "doctor") {
      const doctor = await Doctor.findOne({ user: req.user._id });
      if (!doctor) return res.json({ count: 0, appointments: [] });
      query.doctorId = doctor._id;
    }
    // admin gets all appointments (no extra filter)

    if (status) query.status = status;
    if (date) query.date = date;

    const appointments = await Appointment.find(query)
      .populate("patientId", "name email phone")
      .populate("doctorId", "name specialization hospital fees profileImage")
      .populate("prescription")
      .sort({ createdAt: -1 });

    res.json({ count: appointments.length, appointments });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single appointment by id
// @route   GET /api/appointments/:id
// @access  Private
export const getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate("patientId", "name email phone")
      .populate("doctorId", "name specialization hospital fees profileImage")
      .populate("prescription");

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    res.json({ appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Update appointment status (accept/reject/complete by doctor, cancel by patient)
// @route   PUT /api/appointments/:id
// @access  Private
export const updateAppointment = async (req, res, next) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id).populate("doctorId").populate("patientId");

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    const isPatientOwner = req.user.role === "patient" && String(appointment.patientId._id) === String(req.user._id);
    const isDoctorOwner =
      req.user.role === "doctor" && String(appointment.doctorId.user) === String(req.user._id);

    if (!isPatientOwner && !isDoctorOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this appointment" });
    }

    const allowedForPatient = ["Cancelled"];
    const allowedForDoctor = ["Confirmed", "Rejected", "Completed"];

    if (status) {
      if (isPatientOwner && !allowedForPatient.includes(status)) {
        return res.status(403).json({ message: "Patients can only cancel an appointment" });
      }
      if (isDoctorOwner && !allowedForDoctor.includes(status)) {
        return res.status(403).json({ message: "Invalid status update for a doctor" });
      }
      appointment.status = status;
    }

    await appointment.save();

    // Send confirmation email when a doctor confirms the appointment
    if (status === "Confirmed") {
      await sendEmail({
        to: appointment.patientId.email,
        subject: "Appointment Confirmed",
        html: appointmentConfirmedTemplate({
          patientName: appointment.patientId.name,
          doctorName: appointment.doctorId.name,
          date: appointment.date,
          time: appointment.time,
        }),
      });
    }

    res.json({ appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel/delete an appointment
// @route   DELETE /api/appointments/:id
// @access  Private
export const deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    const isPatientOwner = req.user.role === "patient" && String(appointment.patientId) === String(req.user._id);
    if (!isPatientOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this appointment" });
    }

    await appointment.deleteOne();
    res.json({ message: "Appointment removed" });
  } catch (error) {
    next(error);
  }
};
