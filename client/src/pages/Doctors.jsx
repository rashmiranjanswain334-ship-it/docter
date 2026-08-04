import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { HiOutlineSearch } from "react-icons/hi";
import DoctorCard from "../components/DoctorCard";
import { Loader, EmptyState } from "../components/Loader";
import { getDoctorsApi } from "../api/endpoints";

const SPECIALIZATIONS = ["All", "Cardiology", "Dentist", "Neurologist", "Orthopedic", "General Physician", "Dermatologist", "Pediatrician", "Gynecologist"];

const Doctors = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const specialization = searchParams.get("specialization") || "All";

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (specialization !== "All") params.specialization = specialization;
      const { data } = await getDoctorsApi(params);
      setDoctors(data.doctors);
    } catch {
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = {};
    if (search) params.search = search;
    if (specialization !== "All") params.specialization = specialization;
    setSearchParams(params);
  };

  const handleFilterClick = (spec) => {
    const params = {};
    if (search) params.search = search;
    if (spec !== "All") params.specialization = spec;
    setSearchParams(params);
  };

  return (
    <div className="container-page py-12">
      <div className="max-w-2xl">
        <span className="label">Find a doctor</span>
        <h1 className="font-display text-3xl font-semibold text-ink">Search by symptom or specialization</h1>
      </div>

      <form onSubmit={handleSearchSubmit} className="mt-6 flex gap-3 max-w-xl">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dusk-400" />
          <input
            className="input !pl-10"
            placeholder="e.g. heart, dentist, headache..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      <div className="mt-5 flex flex-wrap gap-2">
        {SPECIALIZATIONS.map((s) => (
          <button
            key={s}
            onClick={() => handleFilterClick(s)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium border transition ${
              specialization === s
                ? "bg-clinical-500 text-white border-clinical-500"
                : "bg-white text-dusk-600 border-dusk-200 hover:border-clinical-400"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <Loader label="Finding doctors..." />
        ) : doctors.length === 0 ? (
          <EmptyState title="No doctors found" subtitle="Try a different search term or specialization." />
        ) : (
          <>
            <p className="text-sm text-dusk-500 mb-4">{doctors.length} doctor{doctors.length !== 1 ? "s" : ""} found</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doc) => <DoctorCard key={doc._id} doctor={doc} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Doctors;
