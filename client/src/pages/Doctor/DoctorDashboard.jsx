import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineCalendar, HiOutlineClock, HiOutlineUser, HiOutlinePlusCircle } from "react-icons/hi";
import { Loader, EmptyState } from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";
import SlotEditor from "../../components/SlotEditor";
import { getAppointmentsApi, updateAppointmentApi, createPrescriptionApi, getDoctorByIdApi, updateDoctorApi } from "../../api/endpoints";
import { useAuth } from "../../context/AuthContext";

const todayStr = () => new Date().toISOString().split("T")[0];

const AvailabilityModal = ({ doctorId, onClose }) => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getDoctorByIdApi(doctorId)
      .then(({ data }) => setSlots(data.doctor.availableSlots || []))
      .catch(() => toast.error("Could not load your availability"))
      .finally(() => setLoading(false));
  }, [doctorId]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateDoctorApi(doctorId, { availableSlots: slots });
      toast.success("Availability updated");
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
        <h2 className="font-display text-lg font-semibold text-ink">Manage availability</h2>
        <p className="text-sm text-dusk-500">Choose the days and times patients can book you.</p>

        <div className="mt-4">
          {loading ? <Loader label="Loading..." /> : <SlotEditor value={slots} onChange={setSlots} />}
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving || loading} className="btn-primary flex-1">{saving ? "Saving..." : "Save availability"}</button>
        </div>
      </div>
    </div>
  );
};

const PrescriptionForm = ({ appointment, onClose, onSaved }) => {
  const [diagnosis, setDiagnosis] = useState("");
  const [advice, setAdvice] = useState("");
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "", notes: "" }]);
  const [saving, setSaving] = useState(false);

  const updateMedicine = (i, field, value) => {
    const copy = [...medicines];
    copy[i][field] = value;
    setMedicines(copy);
  };

  const addMedicine = () => setMedicines([...medicines, { name: "", dosage: "", duration: "", notes: "" }]);
  const removeMedicine = (i) => setMedicines(medicines.filter((_, idx) => idx !== i));

  const handleSave = async () => {
    const validMedicines = medicines.filter((m) => m.name && m.dosage && m.duration);
    if (validMedicines.length === 0) {
      toast.error("Add at least one medicine with name, dosage and duration");
      return;
    }
    setSaving(true);
    try {
      await createPrescriptionApi({
        appointmentId: appointment._id,
        medicines: validMedicines,
        diagnosis,
        advice,
      });
      toast.success("Prescription saved");
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save prescription");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 p-4">
      <div className="card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="font-display text-lg font-semibold text-ink">Add prescription</h2>
        <p className="text-sm text-dusk-500">For {appointment.patientId?.name}</p>

        <div className="mt-4">
          <label className="label">Diagnosis</label>
          <input className="input" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="e.g. Viral fever" />
        </div>

        <div className="mt-4">
          <label className="label">Medicines</label>
          <div className="space-y-3">
            {medicines.map((m, i) => (
              <div key={i} className="rounded-lg border border-dusk-100 p-3 space-y-2">
                <input className="input" placeholder="Medicine name (e.g. Paracetamol)" value={m.name} onChange={(e) => updateMedicine(i, "name", e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <input className="input" placeholder="Dosage (e.g. Twice Daily)" value={m.dosage} onChange={(e) => updateMedicine(i, "dosage", e.target.value)} />
                  <input className="input" placeholder="Duration (e.g. 5 Days)" value={m.duration} onChange={(e) => updateMedicine(i, "duration", e.target.value)} />
                </div>
                <div className="flex gap-2">
                  <input className="input" placeholder="Notes (optional)" value={m.notes} onChange={(e) => updateMedicine(i, "notes", e.target.value)} />
                  {medicines.length > 1 && (
                    <button onClick={() => removeMedicine(i)} className="btn-ghost !px-3 text-pulse">✕</button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button onClick={addMedicine} className="btn-ghost mt-2 text-sm flex items-center gap-1">
            <HiOutlinePlusCircle /> Add another medicine
          </button>
        </div>

        <div className="mt-4">
          <label className="label">Advice</label>
          <textarea className="input min-h-[70px] resize-none" value={advice} onChange={(e) => setAdvice(e.target.value)} placeholder="e.g. Drink plenty of fluids, rest well" />
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-outline flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : "Save prescription"}</button>
        </div>
      </div>
    </div>
  );
};

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("today");
  const [prescriptionTarget, setPrescriptionTarget] = useState(null);
  const [showAvailability, setShowAvailability] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getAppointmentsApi();
      setAppointments(data.appointments);
    } catch {
      toast.error("Could not load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateAppointmentApi(id, { status });
      toast.success(`Appointment ${status.toLowerCase()}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update appointment");
    }
  };

  const today = appointments.filter((a) => a.date === todayStr());
  const pending = appointments.filter((a) => a.status === "Pending");
  const list = tab === "today" ? today : tab === "pending" ? pending : appointments;

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="label">Doctor dashboard</span>
          <h1 className="font-display text-3xl font-semibold text-ink">Welcome, Dr. {user?.name?.split(" ")[0]}</h1>
        </div>
        <button onClick={() => setShowAvailability(true)} className="btn-outline flex items-center gap-1">
          <HiOutlineClock /> Manage availability
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <div className="card p-5"><p className="text-xs text-dusk-400">Today's appointments</p><p className="font-display text-2xl font-semibold text-ink">{today.length}</p></div>
        <div className="card p-5"><p className="text-xs text-dusk-400">Pending requests</p><p className="font-display text-2xl font-semibold text-ink">{pending.length}</p></div>
        <div className="card p-5"><p className="text-xs text-dusk-400">Total appointments</p><p className="font-display text-2xl font-semibold text-ink">{appointments.length}</p></div>
      </div>

      <div className="mt-8 flex gap-2">
        {[["today", "Today"], ["pending", "Pending"], ["all", "All"]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} className={`rounded-full px-4 py-1.5 text-sm font-medium border transition ${tab === key ? "bg-clinical-500 text-white border-clinical-500" : "bg-white text-dusk-600 border-dusk-200"}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading ? (
          <Loader label="Loading appointments..." />
        ) : list.length === 0 ? (
          <EmptyState title="Nothing here" subtitle="No appointments match this view." />
        ) : (
          <div className="space-y-4">
            {list.map((a) => (
              <div key={a._id} className="card p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink flex items-center gap-2"><HiOutlineUser className="text-dusk-400" />{a.patientId?.name}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-dusk-500">
                    <span className="flex items-center gap-1"><HiOutlineCalendar />{a.date}</span>
                    <span className="flex items-center gap-1"><HiOutlineClock />{a.time}</span>
                  </div>
                  {a.reason && <p className="text-xs text-dusk-400 mt-1">"{a.reason}"</p>}
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={a.status} />
                  <StatusBadge status={a.paymentStatus} />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {a.status === "Pending" && (
                    <>
                      <button onClick={() => handleStatusChange(a._id, "Confirmed")} className="btn-primary !py-1.5 !px-3 text-sm">Accept</button>
                      <button onClick={() => handleStatusChange(a._id, "Rejected")} className="btn-danger !py-1.5 !px-3 text-sm">Reject</button>
                    </>
                  )}
                  {a.status === "Confirmed" && (
                    <>
                      <button onClick={() => setPrescriptionTarget(a)} className="btn-outline !py-1.5 !px-3 text-sm">
                        {a.prescription ? "Edit prescription" : "Add prescription"}
                      </button>
                      <button onClick={() => handleStatusChange(a._id, "Completed")} className="btn-secondary !py-1.5 !px-3 text-sm">Mark completed</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {prescriptionTarget && (
        <PrescriptionForm
          appointment={prescriptionTarget}
          onClose={() => setPrescriptionTarget(null)}
          onSaved={load}
        />
      )}

      {showAvailability && user?.doctorProfile && (
        <AvailabilityModal doctorId={user.doctorProfile} onClose={() => setShowAvailability(false)} />
      )}
    </div>
  );
};

export default DoctorDashboard;
