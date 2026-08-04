// Run with: node utils/seed.js
// Creates an admin account and a handful of sample doctors so the app
// has data to demo immediately after setup.
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Doctor from "../models/Doctor.js";

dotenv.config();

const sampleDoctors = [
  { name: "Rajesh Kumar", specialization: "Cardiology", experience: 12, fees: 700, hospital: "City Heart Institute", searchTags: ["heart", "cardiac"] },
  { name: "Anita Sharma", specialization: "Dentist", experience: 8, fees: 400, hospital: "Smile Dental Care", searchTags: ["teeth", "tooth"] },
  { name: "Vikram Singh", specialization: "Neurologist", experience: 15, fees: 900, hospital: "NeuroCare Hospital", searchTags: ["brain", "headache"] },
  { name: "Priya Menon", specialization: "Orthopedic", experience: 10, fees: 600, hospital: "Bone & Joint Clinic", searchTags: ["bone", "joint"] },
  { name: "Suresh Iyer", specialization: "General Physician", experience: 6, fees: 300, hospital: "Wellness Clinic", searchTags: ["fever", "cold"] },
];

const run = async () => {
  await connectDB();
  const salt = await bcrypt.genSalt(10);

  // Admin
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@medicare.com").toLowerCase();
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin@123", salt);
    await User.create({
      name: process.env.ADMIN_NAME || "Super Admin",
      email: adminEmail,
      password: hashed,
      role: "admin",
    });
    console.log(`Admin created: ${adminEmail}`);
  } else {
    console.log("Admin already exists, skipping.");
  }

  // Sample doctors
  for (const d of sampleDoctors) {
    const email = `${d.name.toLowerCase().replace(/\s+/g, ".")}@medicare.com`;
    const exists = await User.findOne({ email });
    if (exists) {
      console.log(`Doctor ${d.name} already exists, skipping.`);
      continue;
    }
    const hashed = await bcrypt.hash("Doctor@123", salt);
    const user = await User.create({ name: d.name, email, password: hashed, role: "doctor" });
    const doctor = await Doctor.create({
      user: user._id,
      name: d.name,
      email,
      specialization: d.specialization,
      experience: d.experience,
      fees: d.fees,
      hospital: d.hospital,
      searchTags: d.searchTags,
      availableSlots: [
        { day: "Monday", times: ["10:00 AM", "11:00 AM", "12:00 PM"] },
        { day: "Wednesday", times: ["2:00 PM", "3:00 PM", "4:00 PM"] },
      ],
    });
    user.doctorProfile = doctor._id;
    await user.save();
    console.log(`Doctor created: ${d.name} (${email} / Doctor@123)`);
  }

  console.log("Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
