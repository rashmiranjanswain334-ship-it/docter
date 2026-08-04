import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineStar, HiOutlineBriefcase, HiOutlineOfficeBuilding, HiOutlineCalendar } from "react-icons/hi";
import { Loader } from "../components/Loader";
import { getDoctorByIdApi, bookAppointmentApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";

const initials = (name = "") => name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [reason, setReason] = useState("");
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    getDoctorByIdApi(id)
      .then(({ data }) => {
        setDoctor(data.doctor);
        if (data.doctor.availableSlots?.length) setSelectedDay(data.doctor.availableSlots[0].day);
      })
      .catch(() => toast.error("Could not load doctor profile"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async () => {
    if (!user) {
      toast.error("Please sign in to book an appointment");
      navigate("/login", { state: { from: `/doctors/${id}` } });
      return;
    }
    if (user.role !== "patient") {
      toast.error("Only patient accounts can book appointments");
      return;
    }
    if (!selectedTime) {
      toast.error("Please select a time slot");
      return;
    }

    setBooking(true);
    try {
      // Use the next date matching the selected weekday, formatted YYYY-MM-DD
      const dayIndex = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].indexOf(selectedDay);
      const today = new Date();
      const diff = (dayIndex - today.getDay() + 7) % 7 || 7;
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + diff);
      const dateStr = targetDate.toISOString().split("T")[0];

      const { data } = await bookAppointmentApi({
        doctorId: doctor._id,
        date: dateStr,
        time: selectedTime,
        reason,
      });
      toast.success("Appointment created — proceed to payment");
      navigate(`/payment/${data.appointment._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <Loader label="Loading doctor profile..." />;
  if (!doctor) return <div className="container-page py-16 text-center text-dusk-500">Doctor not found.</div>;

  return (
    <div className="container-page py-12 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="card p-6 flex items-start gap-5">
          <div className="h-20 w-20 shrink-0 rounded-full bg-clinical-500 text-white flex items-center justify-center font-display text-2xl font-semibold">
            {initials(doctor.name)}
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">Dr. {doctor.name}</h1>
            <p className="text-clinical-600 font-medium">{doctor.specialization}</p>
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-dusk-500">
              <span className="flex items-center gap-1"><HiOutlineStar className="text-amberglow" />{doctor.rating?.toFixed(1)}</span>
              <span className="flex items-center gap-1"><HiOutlineBriefcase />{doctor.experience} yrs experience</span>
              {doctor.hospital && <span className="flex items-center gap-1"><HiOutlineOfficeBuilding />{doctor.hospital}</span>}
            </div>
          </div>
        </div>

        {doctor.about && (
          <div className="card p-6 mt-6">
            <h2 className="font-display text-lg font-semibold text-ink mb-2">About</h2>
            <p className="text-sm text-dusk-600 leading-relaxed">{doctor.about}</p>
          </div>
        )}

        <div className="card p-6 mt-6">
          <h2 className="font-display text-lg font-semibold text-ink mb-4 flex items-center gap-2">
            <HiOutlineCalendar className="text-clinical-500" /> Availability
          </h2>
          {doctor.availableSlots?.length ? (
            <>
              <div className="flex flex-wrap gap-2">
                {doctor.availableSlots.map((slot) => (
                  <button
                    key={slot.day}
                    onClick={() => { setSelectedDay(slot.day); setSelectedTime(null); }}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium border transition ${
                      selectedDay === slot.day
                        ? "bg-clinical-500 text-white border-clinical-500"
                        : "bg-white text-dusk-600 border-dusk-200 hover:border-clinical-400"
                    }`}
                  >
                    {slot.day}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {doctor.availableSlots.find((s) => s.day === selectedDay)?.times.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`rounded-lg px-3 py-2 text-sm border transition ${
                      selectedTime === t
                        ? "bg-dusk-900 text-white border-dusk-900"
                        : "bg-white text-dusk-700 border-dusk-200 hover:border-clinical-400"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-dusk-500">No slots published yet. Please check back soon.</p>
          )}
        </div>
      </div>

      <div>
        <div className="card p-6 sticky top-24">
          <span className="text-xs text-dusk-400">Consultation fee</span>
          <p className="font-display text-3xl font-semibold text-ink">₹{doctor.fees}</p>

          <label className="label mt-5">Reason for visit (optional)</label>
          <textarea
            className="input min-h-[90px] resize-none"
            placeholder="Briefly describe your symptoms..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <button onClick={handleBook} disabled={booking} className="btn-primary w-full mt-4">
            {booking ? "Booking..." : "Book appointment"}
          </button>
          <p className="text-xs text-dusk-400 mt-3 text-center">You'll pay securely on the next step.</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
