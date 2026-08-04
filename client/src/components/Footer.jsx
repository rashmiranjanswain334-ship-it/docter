import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-dusk-900 text-dusk-200 mt-24">
    <div className="container-page py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2 font-display text-lg font-semibold text-white">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-clinical-500 text-white text-sm">+</span>
          MediCare
        </div>
        <p className="mt-3 text-sm text-dusk-400 max-w-xs">
          Book trusted doctors across specializations, in minutes — from your phone or desktop.
        </p>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white mb-3">Explore</h4>
        <ul className="space-y-2 text-sm text-dusk-400">
          <li><Link to="/doctors" className="hover:text-clinical-300">Find doctors</Link></li>
          <li><Link to="/about" className="hover:text-clinical-300">About us</Link></li>
          <li><Link to="/register" className="hover:text-clinical-300">Create account</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white mb-3">Specializations</h4>
        <ul className="space-y-2 text-sm text-dusk-400">
          <li>Cardiology</li>
          <li>Dentist</li>
          <li>Neurologist</li>
          <li>Orthopedic</li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
        <ul className="space-y-2 text-sm text-dusk-400">
          <li>support@medicare.app</li>
          <li>+91 98765 43210</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-dusk-800 py-6 text-center text-xs text-dusk-500">
      © {new Date().getFullYear()} MediCare. Built for demonstration purposes.
    </div>
  </footer>
);

export default Footer;
