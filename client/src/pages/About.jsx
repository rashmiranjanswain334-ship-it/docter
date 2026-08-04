const VALUES = [
  { title: "Access", desc: "Specialists across cardiology, dentistry, neurology and orthopedics, searchable by symptom." },
  { title: "Transparency", desc: "Upfront fees, real availability, and appointment status you can track end-to-end." },
  { title: "Trust", desc: "Every doctor account is added and verified by our admin team before appearing in search." },
];

const About = () => (
  <div className="container-page py-16 max-w-4xl">
    <span className="label">About MediCare</span>
    <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink">
      A simpler way to find and book the right doctor
    </h1>
    <p className="text-dusk-600 mt-5 leading-relaxed">
      MediCare connects patients with verified specialists across cardiology, dentistry, neurology,
      orthopedics and general medicine. Search by symptom, compare doctors by experience and fees,
      book a slot that works for you, and pay securely — all in one place.
    </p>

    <div className="grid md:grid-cols-3 gap-6 mt-12">
      {VALUES.map((v) => (
        <div key={v.title} className="card p-6">
          <h3 className="font-display text-lg font-semibold text-clinical-600">{v.title}</h3>
          <p className="text-sm text-dusk-500 mt-2">{v.desc}</p>
        </div>
      ))}
    </div>

    <div className="mt-12 card p-8 bg-dusk-900 text-white">
      <h3 className="font-display text-xl font-semibold">For doctors</h3>
      <p className="text-dusk-300 mt-2 text-sm">
        Doctor accounts are onboarded by our admin team. If you're a practicing specialist interested
        in joining, reach out at <span className="text-clinical-300">support@medicare.app</span>.
      </p>
    </div>
  </div>
);

export default About;
