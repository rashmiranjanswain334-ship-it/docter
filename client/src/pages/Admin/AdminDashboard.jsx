import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { HiOutlineUserGroup, HiOutlineUsers, HiOutlineCalendar, HiOutlineCurrencyRupee } from "react-icons/hi";
import { Loader } from "../../components/Loader";
import { getDashboardStatsApi } from "../../api/endpoints";

const COLORS = ["#0F9D8E", "#3FC0AB", "#4C5D80", "#F2603F", "#F5A524", "#7BD8C7", "#374865", "#9FADC2"];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStatsApi()
      .then(({ data }) => setStats(data))
      .catch(() => toast.error("Could not load dashboard stats"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard..." />;
  if (!stats) return null;

  const cards = [
    { label: "Doctors", value: stats.doctors, icon: HiOutlineUserGroup, to: "/admin/doctors" },
    { label: "Patients", value: stats.patients, icon: HiOutlineUsers, to: "/admin/patients" },
    { label: "Appointments", value: stats.appointments, icon: HiOutlineCalendar, to: "/admin/appointments" },
    { label: "Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: HiOutlineCurrencyRupee, to: "/admin/appointments" },
  ];

  return (
    <div className="container-page py-10">
      <span className="label">Admin dashboard</span>
      <h1 className="font-display text-3xl font-semibold text-ink">Platform overview</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="card p-5 hover:shadow-lg transition-shadow">
            <c.icon className="text-2xl text-clinical-500" />
            <p className="font-display text-2xl font-semibold text-ink mt-2">{c.value}</p>
            <p className="text-xs text-dusk-400 mt-1">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-ink mb-4">Appointments by status</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats.statusBreakdown.map((s) => ({ name: s._id, count: s.count }))}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4C5D80" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#4C5D80" }} />
              <Tooltip />
              <Bar dataKey="count" fill="#0F9D8E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-ink mb-4">Doctors by specialization</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={stats.specializationBreakdown.map((s) => ({ name: s._id, value: s.count }))}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label={({ name }) => name}
              >
                {stats.specializationBreakdown.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
