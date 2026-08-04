import { Link } from "react-router-dom";
import { HiOutlineHeart, HiOutlineSparkles, HiOutlineShieldCheck, HiArrowRight } from "react-icons/hi";
import { HiOutlineChatBubbleBottomCenterText } from "react-icons/hi2";

const SPECIALIZATIONS = [
  { name: "Cardiology", tagline: "Heart & chest care", icon: "❤️" },
  { name: "Dentist", tagline: "Teeth & gum care", icon: "🦷" },
  { name: "Neurologist", tagline: "Brain & nerve care", icon: "🧠" },
  { name: "Orthopedic", tagline: "Bone & joint care", icon: "🦴" },
];

const STEPS = [
  { title: "Search", desc: "Tell us the symptom or specialization — we'll match you to the right doctor." },
  { title: "Book", desc: "Pick a date and time from the doctor's live availability." },
  { title: "Pay & confirm", desc: "Secure payment, instant confirmation by email." },
];

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-dusk-900">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, #0F9D8E 0%, transparent 40%), radial-gradient(circle at 80% 60%, #F2603F 0%, transparent 35%)"
        }} />
        <div className="container-page relative py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="badge bg-clinical-500/20 text-clinical-300 mb-4">Trusted by 150+ patients</span>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
              Say what hurts.<br /> We'll find the doctor.
            </h1>
            <p className="mt-5 text-dusk-300 text-lg max-w-md">
              Search by symptom — "heart", "teeth", "back" — and book a verified specialist in under two minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/doctors" className="btn-primary text-base">
                Find a doctor <HiArrowRight />
              </Link>
              <Link to="/register" className="btn text-base bg-white/10 text-white hover:bg-white/20">
                Create free account
              </Link>
            </div>
          </div>

          <div className="card p-6 md:p-8 bg-white/95">
            <p className="label !mb-3">Quick search</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const term = e.target.elements.q.value.trim();
                window.location.href = term ? `/doctors?search=${encodeURIComponent(term)}` : "/doctors";
              }}
              className="flex flex-col gap-3"
            >
              <input name="q" className="input" placeholder="e.g. heart, dentist, headache..." />
              <button type="submit" className="btn-primary w-full">Search doctors</button>
            </form>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {SPECIALIZATIONS.map((s) => (
                <Link
                  key={s.name}
                  to={`/doctors?specialization=${encodeURIComponent(s.name)}`}
                  className="flex items-center gap-2 rounded-lg border border-dusk-100 px-3 py-2 text-sm text-dusk-700 hover:border-clinical-300 hover:bg-clinical-50 transition"
                >
                  <span>{s.icon}</span> {s.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-dusk-100 bg-white">
        <div className="container-page py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["20+", "Doctors"],
            ["150+", "Patients"],
            ["320+", "Appointments"],
            ["₹25,000+", "Processed"],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-display text-2xl md:text-3xl font-semibold text-ink">{num}</p>
              <p className="text-xs uppercase tracking-wide text-dusk-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-20">
        <div className="max-w-xl mb-12">
          <span className="label">How it works</span>
          <h2 className="font-display text-3xl font-semibold text-ink">Three steps to your next appointment</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div key={step.title} className="card p-6 relative">
              <span className="font-display text-5xl text-clinical-100 absolute top-4 right-5">{i + 1}</span>
              <h3 className="font-display text-lg font-semibold text-ink relative">{step.title}</h3>
              <p className="text-sm text-dusk-500 mt-2 relative">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust row */}
      <section className="bg-clinical-900 text-white">
        <div className="container-page py-16 grid md:grid-cols-3 gap-8">
          {[
            [HiOutlineShieldCheck, "Verified specialists", "Every doctor profile is reviewed before it goes live."],
            [HiOutlineHeart, "Real-time slots", "Book only the times a doctor has actually opened up."],
            [HiOutlineChatBubbleBottomCenterText, "Instant confirmation", "Get an email the moment your doctor confirms."],
          ].map(([Icon, title, desc]) => (
            <div key={title} className="flex gap-4">
              <Icon className="text-3xl text-clinical-300 shrink-0" />
              <div>
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-clinical-100/80 mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-20 text-center">
        <HiOutlineSparkles className="mx-auto text-3xl text-clinical-500" />
        <h2 className="font-display text-3xl font-semibold text-ink mt-4">Ready when you are</h2>
        <p className="text-dusk-500 mt-2">Create your account and book your first appointment today.</p>
        <Link to="/register" className="btn-primary mt-6 text-base">Get started free</Link>
      </section>
    </div>
  );
};

export default Home;
