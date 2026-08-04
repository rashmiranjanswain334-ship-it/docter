import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import PrescriptionView from "./pages/PrescriptionView";
import NotFound from "./pages/NotFound";

import PatientDashboard from "./pages/Patient/PatientDashboard";
import PaymentPage from "./pages/Patient/PaymentPage";

import DoctorDashboard from "./pages/Doctor/DoctorDashboard";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageDoctors from "./pages/Admin/ManageDoctors";
import AllPatients from "./pages/Admin/AllPatients";
import AllAppointments from "./pages/Admin/AllAppointments";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Shared (any authenticated user) */}
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/prescription/:appointmentId" element={<ProtectedRoute><PrescriptionView /></ProtectedRoute>} />

          {/* Patient */}
          <Route path="/patient/dashboard" element={<ProtectedRoute roles={["patient"]}><PatientDashboard /></ProtectedRoute>} />
          <Route path="/payment/:id" element={<ProtectedRoute roles={["patient"]}><PaymentPage /></ProtectedRoute>} />

          {/* Doctor */}
          <Route path="/doctor/dashboard" element={<ProtectedRoute roles={["doctor"]}><DoctorDashboard /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/doctors" element={<ProtectedRoute roles={["admin"]}><ManageDoctors /></ProtectedRoute>} />
          <Route path="/admin/patients" element={<ProtectedRoute roles={["admin"]}><AllPatients /></ProtectedRoute>} />
          <Route path="/admin/appointments" element={<ProtectedRoute roles={["admin"]}><AllAppointments /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
