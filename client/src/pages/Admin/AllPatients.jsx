import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader, EmptyState } from "../../components/Loader";
import { getAllPatientsApi } from "../../api/endpoints";

const AllPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPatientsApi()
      .then(({ data }) => setPatients(data.patients))
      .catch(() => toast.error("Could not load patients"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container-page py-10">
      <span className="label">Admin</span>
      <h1 className="font-display text-3xl font-semibold text-ink">All patients</h1>

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading patients..." />
        ) : patients.length === 0 ? (
          <EmptyState title="No patients yet" />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-dusk-400 border-b border-dusk-100">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Email</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((p) => (
                  <tr key={p._id} className="border-b border-dusk-50 last:border-0">
                    <td className="p-4 font-medium text-ink">{p.name}</td>
                    <td className="p-4 text-dusk-600">{p.email}</td>
                    <td className="p-4 text-dusk-600">{p.phone || "—"}</td>
                    <td className="p-4 text-dusk-500">{new Date(p.createdAt).toLocaleDateString()}</td>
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

export default AllPatients;
