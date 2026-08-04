import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const SPECIALIZATIONS = ["Cardiology", "Dentist", "Neurologist", "Orthopedic", "General Physician", "Dermatologist", "Pediatrician", "Gynecologist"];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("patient");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", password: "", phone: "",
    specialization: "", experience: "", fees: "", hospital: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register({ ...form, role });
      toast.success(`Account created — welcome, ${user.name.split(" ")[0]}!`);
      navigate(role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-16 max-w-lg">
      <div className="card p-8">
        <h1 className="font-display text-2xl font-semibold text-ink">Create your account</h1>
        <p className="text-sm text-dusk-500 mt-1">Book appointments as a patient, or register as a doctor.</p>

        <div className="mt-6 flex rounded-full bg-dusk-100 p-1">
          {["patient", "doctor"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`flex-1 rounded-full py-2 text-sm font-semibold capitalize transition ${
                role === r ? "bg-white text-clinical-600 shadow-sm" : "text-dusk-500"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label">Full name</label>
            <input name="name" required className="input" placeholder="Rashmi Patel" value={form.name} onChange={handleChange} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Email</label>
              <input type="email" name="email" required className="input" placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Phone</label>
              <input name="phone" className="input" placeholder="98765 43210" value={form.phone} onChange={handleChange} />
            </div>
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" name="password" required minLength={6} className="input" placeholder="At least 6 characters" value={form.password} onChange={handleChange} />
          </div>

          {role === "doctor" && (
            <div className="space-y-4 pt-2 border-t border-dusk-100">
              <div>
                <label className="label">Specialization</label>
                <select name="specialization" required className="input" value={form.specialization} onChange={handleChange}>
                  <option value="">Select specialization</option>
                  {SPECIALIZATIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Experience (yrs)</label>
                  <input type="number" min="0" name="experience" className="input" placeholder="5" value={form.experience} onChange={handleChange} />
                </div>
                <div>
                  <label className="label">Fees (₹)</label>
                  <input type="number" min="0" name="fees" className="input" placeholder="500" value={form.fees} onChange={handleChange} />
                </div>
              </div>
              <div>
                <label className="label">Hospital / Clinic</label>
                <input name="hospital" className="input" placeholder="City Care Hospital" value={form.hospital} onChange={handleChange} />
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="text-sm text-dusk-500 mt-6 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-clinical-600 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
