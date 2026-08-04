import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineClipboardList } from "react-icons/hi";
import { Loader } from "../components/Loader";
import { getPrescriptionApi } from "../api/endpoints";

const PrescriptionView = () => {
  const { appointmentId } = useParams();
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getPrescriptionApi(appointmentId)
      .then(({ data }) => setPrescription(data.prescription))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [appointmentId]);

  if (loading) return <Loader label="Loading prescription..." />;
  if (notFound || !prescription) {
    return (
      <div className="container-page py-16 text-center">
        <p className="text-dusk-500">No prescription found for this appointment yet.</p>
        <Link to="/" className="btn-outline mt-4 inline-flex">Back to home</Link>
      </div>
    );
  }

  return (
    <div className="container-page py-16 max-w-2xl">
      <div className="card p-8">
        <div className="flex items-center gap-3 border-b border-dusk-100 pb-5">
          <HiOutlineClipboardList className="text-3xl text-clinical-500" />
          <div>
            <h1 className="font-display text-xl font-semibold text-ink">Prescription</h1>
            <p className="text-sm text-dusk-500">
              Dr. {prescription.doctorId?.name} · {prescription.doctorId?.specialization}
            </p>
          </div>
        </div>

        {prescription.diagnosis && (
          <div className="mt-5">
            <p className="label">Diagnosis</p>
            <p className="text-sm text-dusk-700">{prescription.diagnosis}</p>
          </div>
        )}

        <div className="mt-5">
          <p className="label">Medicines</p>
          <div className="space-y-3">
            {prescription.medicines?.map((m, i) => (
              <div key={i} className="rounded-lg border border-dusk-100 p-4">
                <p className="font-semibold text-ink">{m.name}</p>
                <p className="text-sm text-dusk-500">{m.dosage} · {m.duration}</p>
                {m.notes && <p className="text-xs text-dusk-400 mt-1">{m.notes}</p>}
              </div>
            ))}
          </div>
        </div>

        {prescription.advice && (
          <div className="mt-5">
            <p className="label">Doctor's advice</p>
            <p className="text-sm text-dusk-700">{prescription.advice}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrescriptionView;
