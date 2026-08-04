import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineTrash, HiOutlinePlus, HiOutlineClock } from "react-icons/hi";
import { Loader, EmptyState } from "../../components/Loader";
import SlotEditor from "../../components/SlotEditor";
import { getDoctorsApi, createDoctorApi, updateDoctorApi, deleteDoctorApi } from "../../api/endpoints";

const SPECIALIZATIONS = ["Cardiology", "Dentist", "Neurologist", "Orthopedic", "General Physician", "Dermatologist", "Pediatrician", "Gynecologist"];

const emptyForm = { name: "", email: "", password: "", specialization: "", experience: "", fees: "", hospital: "" };

// Modal for editing an existing doctor's weekly availability
const EditSlotsModal = ({ doctor, onClose, onSaved }) => {
  const [slots, setSlots] = useState(doctor.availableSlots || []);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateDoctorApi(doctor._id, { availableSlots: slots });
      toast.success("Availability updated");
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update availability");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 p-4">
      <div className="card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="font-display text-lg font-semibold text-ink">Availability</h2>
        <p className="text-sm text-dusk-500">Dr. {doctor.name} · {doctor.specialization}</p>

        <div className="mt-4">
          <SlotEditor value={slots} onChange={setSlots} />
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : "Save availability"}</button>
        </div>
      </div>
    </div>
  );
};

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [slots, setSlots] = useState([]);
  const [saving, setSaving] = useState(false);
  const [slotsTarget, setSlotsTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getDoctorsApi();
      setDoctors(data.doctors);
    } catch {
      toast.error("Could not load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (slots.length === 0 || slots.every((s) => s.times.length === 0)) {
      toast.error("Add at least one day with a time slot before creating the doctor");
      return;
    }
    setSaving(true);
    try {
      await createDoctorApi({ ...form, availableSlots: slots });
      toast.success("Doctor added");
      setForm(emptyForm);
      setSlots([]);
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add doctor");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Remove Dr. ${name}? This cannot be undone.`)) return;
    try {
      await deleteDoctorApi(id);
      toast.success("Doctor removed");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not remove doctor");
    }
  };

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="label">Admin</span>
          <h1 className="font-display text-3xl font-semibold text-ink">Manage doctors</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-1">
          <HiOutlinePlus /> {showForm ? "Close form" : "Add doctor"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="card p-6 mt-6 grid sm:grid-cols-2 gap-4">
          <div><label className="label">Name</label><input name="name" required className="input" value={form.name} onChange={handleChange} /></div>
          <div><label className="label">Email</label><input type="email" name="email" required className="input" value={form.email} onChange={handleChange} /></div>
          <div><label className="label">Temporary password</label><input type="password" name="password" required minLength={6} className="input" value={form.password} onChange={handleChange} /></div>
          <div>
            <label className="label">Specialization</label>
            <select name="specialization" required className="input" value={form.specialization} onChange={handleChange}>
              <option value="">Select</option>
              {SPECIALIZATIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div><label className="label">Experience (yrs)</label><input type="number" min="0" name="experience" className="input" value={form.experience} onChange={handleChange} /></div>
          <div><label className="label">Fees (₹)</label><input type="number" min="0" name="fees" className="input" value={form.fees} onChange={handleChange} /></div>
          <div className="sm:col-span-2"><label className="label">Hospital</label><input name="hospital" className="input" value={form.hospital} onChange={handleChange} /></div>

          <div className="sm:col-span-2">
            <label className="label">Weekly availability</label>
            <SlotEditor value={slots} onChange={setSlots} />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? "Adding..." : "Add doctor"}</button>
          </div>
        </form>
      )}

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading doctors..." />
        ) : doctors.length === 0 ? (
          <EmptyState title="No doctors yet" subtitle="Add your first doctor to get started." />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-dusk-400 border-b border-dusk-100">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Specialization</th>
                  <th className="p-4 font-medium">Experience</th>
                  <th className="p-4 font-medium">Fees</th>
                  <th className="p-4 font-medium">Rating</th>
                  <th className="p-4 font-medium">Slots</th>
                  <th className="p-4 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((d) => (
                  <tr key={d._id} className="border-b border-dusk-50 last:border-0">
                    <td className="p-4 font-medium text-ink">Dr. {d.name}</td>
                    <td className="p-4 text-clinical-600">{d.specialization}</td>
                    <td className="p-4">{d.experience} yrs</td>
                    <td className="p-4">₹{d.fees}</td>
                    <td className="p-4">{d.rating?.toFixed(1)}</td>
                    <td className="p-4">
                      {d.availableSlots?.length > 0 ? (
                        <span className="badge bg-clinical-100 text-clinical-700">{d.availableSlots.length} day(s) set</span>
                      ) : (
                        <span className="badge bg-amberglow/15 text-amberglow">No slots</span>
                      )}
                    </td>
                    <td className="p-4 text-right flex items-center justify-end gap-3">
                      <button onClick={() => setSlotsTarget(d)} className="text-clinical-600 hover:text-clinical-700" title="Edit availability">
                        <HiOutlineClock className="text-lg" />
                      </button>
                      <button onClick={() => handleDelete(d._id, d.name)} className="text-pulse hover:text-pulse/70" title="Delete doctor">
                        <HiOutlineTrash className="text-lg" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {slotsTarget && (
        <EditSlotsModal doctor={slotsTarget} onClose={() => setSlotsTarget(null)} onSaved={load} />
      )}
    </div>
  );
};

export default ManageDoctors;
