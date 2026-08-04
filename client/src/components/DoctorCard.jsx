import { Link } from "react-router-dom";
import { HiOutlineStar, HiOutlineBriefcase, HiOutlineOfficeBuilding } from "react-icons/hi";

const initials = (name = "") =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

const DoctorCard = ({ doctor }) => (
  <div className="card p-5 flex flex-col h-full hover:shadow-lg hover:-translate-y-0.5 transition-transform duration-150">
    <div className="flex items-start gap-4">
      <div className="h-14 w-14 shrink-0 rounded-full bg-clinical-500 text-white flex items-center justify-center font-display text-lg font-semibold">
        {initials(doctor.name)}
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold text-ink truncate">Dr. {doctor.name}</h3>
        <p className="text-sm text-clinical-600 font-medium">{doctor.specialization}</p>
        <div className="flex items-center gap-1 text-xs text-dusk-500 mt-1">
          <HiOutlineStar className="text-amberglow" />
          {doctor.rating?.toFixed(1) ?? "4.5"} rating
        </div>
      </div>
    </div>

    <div className="mt-4 space-y-1.5 text-sm text-dusk-600">
      <div className="flex items-center gap-2">
        <HiOutlineBriefcase className="text-dusk-400" /> {doctor.experience} yrs experience
      </div>
      {doctor.hospital && (
        <div className="flex items-center gap-2">
          <HiOutlineOfficeBuilding className="text-dusk-400" /> {doctor.hospital}
        </div>
      )}
    </div>

    <div className="mt-5 pt-4 border-t border-dusk-100 flex items-center justify-between">
      <div>
        <span className="text-xs text-dusk-400 block">Consultation fee</span>
        <span className="font-display text-lg font-semibold text-ink">₹{doctor.fees}</span>
      </div>
      <Link to={`/doctors/${doctor._id}`} className="btn-primary !py-2 !px-4 text-sm">
        View profile
      </Link>
    </div>
  </div>
);

export default DoctorCard;
