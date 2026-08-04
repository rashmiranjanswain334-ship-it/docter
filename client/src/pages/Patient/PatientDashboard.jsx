import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineCalendar, HiOutlineClock, HiOutlineDocumentText } from "react-icons/hi";
import { Loader, EmptyState } from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";
import { getAppointmentsApi, updateAppointmentApi } from "../../api/endpoints";
import { useAuth } from "../../context/AuthContext";

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getAppointmentsApi();
      setAppointments(data.appointments);
    } catch {
      toast.error("Could not load your appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCancel = async (id) => {
    if (!confirm("Cancel this appointment?")) return;
    try {
      await updateAppointmentApi(id, { status: "Cancelled" });
      toast.success("Appointment cancelled");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel appointment");
    }
  };

  const filtered = filter === "All" ? appointments : appointments.filter((a) => a.status === filter);
  const upcoming = appointments.filter((a) => ["Pending", "Confirmed"].includes(a.status)).length;

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="label">Patient dashboard</span>
          <h1 className="font-display text-3xl font-semibold text-ink">Welcome back, {user?.name?.split(" ")[0]}</h1>
        </div>
        <Link to="/doctors" className="btn-primary">Book new appointment</Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <div className="card p-5">
          <p className="text-xs text-dusk-400">Upcoming</p>
          <p className="font-display text-2xl font-semibold text-ink">{upcoming}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-dusk-400">Total appointments</p>
          <p className="font-display text-2xl font-semibold text-ink">{appointments.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-dusk-400">Completed</p>
          <p className="font-display text-2xl font-semibold text-ink">
            {appointments.filter((a) => a.status === "Completed").length}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {["All", "Pending", "Confirmed", "Completed", "Cancelled", "Rejected"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium border transition ${
              filter === s ? "bg-clinical-500 text-white border-clinical-500" : "bg-white text-dusk-600 border-dusk-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading ? (
          <Loader label="Loading appointments..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No appointments here"
            subtitle="Book an appointment with a specialist to get started."
            action={<Link to="/doctors" className="btn-primary">Find a doctor</Link>}
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((a) => (
              <div key={a._id} className="card p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink">Dr. {a.doctorId?.name}</p>
                  <p className="text-sm text-clinical-600">{a.doctorId?.specialization}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-dusk-500">
                    <span className="flex items-center gap-1"><HiOutlineCalendar />{a.date}</span>
                    <span className="flex items-center gap-1"><HiOutlineClock />{a.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={a.status} />
                  <StatusBadge status={a.paymentStatus} />
                </div>
                <div className="flex gap-2">
                  {a.paymentStatus === "Unpaid" && a.status !== "Cancelled" && a.status !== "Rejected" && (
                    <Link to={`/payment/${a._id}`} className="btn-primary !py-1.5 !px-3 text-sm">Pay now</Link>
                  )}
                  {a.prescription && (
                    <Link to={`/prescription/${a._id}`} className="btn-outline !py-1.5 !px-3 text-sm flex items-center gap-1">
                      <HiOutlineDocumentText /> Prescription
                    </Link>
                  )}
                  {["Pending", "Confirmed"].includes(a.status) && (
                    <button onClick={() => handleCancel(a._id)} className="btn-danger !py-1.5 !px-3 text-sm">Cancel</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;
