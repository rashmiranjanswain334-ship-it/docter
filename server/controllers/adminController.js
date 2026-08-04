import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

// @desc    Get all patients
// @route   GET /api/admin/patients
// @access  Private/Admin
export const getAllPatients = async (req, res, next) => {
  try {
    const patients = await User.find({ role: "patient" }).sort({ createdAt: -1 });
    res.json({ count: patients.length, patients });
  } catch (error) {
    next(error);
  }
};

// @desc    Dashboard statistics: doctors, patients, appointments, revenue
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res, next) => {
  try {
    const [doctorsCount, patientsCount, appointmentsCount, paidAppointments] = await Promise.all([
      Doctor.countDocuments(),
      User.countDocuments({ role: "patient" }),
      Appointment.countDocuments(),
      Appointment.find({ paymentStatus: "Paid" }).select("fees"),
    ]);

    const revenue = paidAppointments.reduce((sum, a) => sum + (a.fees || 0), 0);

    const statusBreakdown = await Appointment.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const specializationBreakdown = await Doctor.aggregate([
      { $group: { _id: "$specialization", count: { $sum: 1 } } },
    ]);

    res.json({
      doctors: doctorsCount,
      patients: patientsCount,
      appointments: appointmentsCount,
      revenue,
      statusBreakdown,
      specializationBreakdown,
    });
  } catch (error) {
    next(error);
  }
};
