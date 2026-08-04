import Doctor from "../models/Doctor.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Maps common symptom/keyword searches to specializations so
// searching "heart" surfaces Cardiologists, "teeth" surfaces Dentists, etc.
const KEYWORD_MAP = {
  heart: "Cardiology",
  cardiac: "Cardiology",
  chest: "Cardiology",
  teeth: "Dentist",
  tooth: "Dentist",
  dental: "Dentist",
  gum: "Dentist",
  brain: "Neurologist",
  nerve: "Neurologist",
  headache: "Neurologist",
  migraine: "Neurologist",
  bone: "Orthopedic",
  joint: "Orthopedic",
  fracture: "Orthopedic",
  back: "Orthopedic",
  skin: "Dermatologist",
  child: "Pediatrician",
  kid: "Pediatrician",
  baby: "Pediatrician",
  pregnancy: "Gynecologist",
  women: "Gynecologist",
};

// @desc    Get all doctors, with search + specialization filter
// @route   GET /api/doctors?search=&specialization=
// @access  Public
export const getDoctors = async (req, res, next) => {
  try {
    const { search, specialization } = req.query;
    const query = { isActive: true };

    if (specialization && specialization !== "All") {
      query.specialization = specialization;
    }

    if (search) {
      const term = search.trim().toLowerCase();
      const mappedSpecialization = KEYWORD_MAP[term];

      query.$or = [
        { name: { $regex: term, $options: "i" } },
        { specialization: { $regex: term, $options: "i" } },
        { searchTags: { $in: [term] } },
        { hospital: { $regex: term, $options: "i" } },
      ];

      if (mappedSpecialization) {
        query.$or.push({ specialization: mappedSpecialization });
      }
    }

    const doctors = await Doctor.find(query).sort({ rating: -1 });
    res.json({ count: doctors.length, doctors });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single doctor by id
// @route   GET /api/doctors/:id
// @access  Public
export const getDoctorById = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new doctor (creates linked User account too)
// @route   POST /api/doctors
// @access  Private/Admin
export const createDoctor = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      specialization,
      experience,
      fees,
      hospital,
      about,
      availableSlots,
      searchTags,
    } = req.body;

    if (!name || !email || !password || !specialization) {
      return res.status(400).json({ message: "Name, email, password and specialization are required" });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "A user with this email already exists" });
    }

    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT_ROUNDS) || 10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: "doctor",
    });

    const doctor = await Doctor.create({
      user: user._id,
      name,
      email: email.toLowerCase(),
      specialization,
      experience: experience || 0,
      fees: fees || 500,
      hospital: hospital || "",
      about: about || "",
      availableSlots: availableSlots || [],
      searchTags: searchTags || [],
      profileImage: req.file ? `/uploads/${req.file.filename}` : "",
    });

    user.doctorProfile = doctor._id;
    await user.save();

    res.status(201).json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a doctor profile
// @route   PUT /api/doctors/:id
// @access  Private/Admin or the doctor themselves
export const updateDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const isOwner = req.user.role === "doctor" && String(doctor.user) === String(req.user._id);
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ message: "Not authorized to update this doctor profile" });
    }

    const fields = ["name", "specialization", "experience", "fees", "hospital", "about", "availableSlots", "searchTags", "isActive"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) doctor[field] = req.body[field];
    });

    if (req.file) doctor.profileImage = `/uploads/${req.file.filename}`;

    await doctor.save();
    res.json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a doctor (and their user account)
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
export const deleteDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    await User.findByIdAndDelete(doctor.user);
    await doctor.deleteOne();

    res.json({ message: "Doctor removed successfully" });
  } catch (error) {
    next(error);
  }
};
