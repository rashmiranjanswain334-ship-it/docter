import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader, EmptyState } from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";
import { getAppointmentsApi } from "../../api/endpoints";

const AllAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAppointmentsApi()
      .then(({ data }) => setAppointments(data.appointments))
      .catch(() => toast.error("Could not load appointments"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container-page py-10">
      <span className="label">Admin</span>
      <h1 className="font-display text-3xl font-semibold text-ink">All appointments</h1>

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading appointments..." />
        ) : appointments.length === 0 ? (
          <EmptyState title="No appointments yet" />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-dusk-400 border-b border-dusk-100">
                  <th className="p-4 font-medium">Patient</th>
                  <th className="p-4 font-medium">Doctor</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Time</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Payment</th>
                  <th className="p-4 font-medium">Fees</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a._id} className="border-b border-dusk-50 last:border-0">
                    <td className="p-4 font-medium text-ink">{a.patientId?.name}</td>
                    <td className="p-4 text-clinical-600">Dr. {a.doctorId?.name}</td>
                    <td className="p-4 text-dusk-600">{a.date}</td>
                    <td className="p-4 text-dusk-600">{a.time}</td>
                    <td className="p-4"><StatusBadge status={a.status} /></td>
                    <td className="p-4"><StatusBadge status={a.paymentStatus} /></td>
                    <td className="p-4 text-dusk-600">₹{a.fees}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllAppointments;
