import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { useAuth } from "../context/AuthContext";

const dashboardPathFor = (role) => {
  if (role === "patient") return "/patient/dashboard";
  if (role === "doctor") return "/doctor/dashboard";
  if (role === "admin") return "/admin/dashboard";
  return "/";
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/doctors", label: "Doctors" },
    { to: "/about", label: "About" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-dusk-100">
      <nav className="container-page flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-clinical-500 text-white text-sm">+</span>
          MediCare
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-clinical-600" : "text-dusk-600 hover:text-clinical-600"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to={dashboardPathFor(user.role)} className="btn-outline !py-2">
                {user.name.split(" ")[0]}'s Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-ghost !py-2">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost !py-2">Sign in</Link>
              <Link to="/register" className="btn-primary !py-2">Get started</Link>
            </>
          )}
        </div>

        <button className="md:hidden text-2xl text-dusk-700" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-dusk-100 bg-white">
          <div className="container-page py-4 flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium text-dusk-700">
                {l.label}
              </Link>
            ))}
            <hr className="border-dusk-100" />
            {user ? (
              <>
                <Link to={dashboardPathFor(user.role)} onClick={() => setOpen(false)} className="btn-outline w-full">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn-ghost w-full">Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost w-full">Sign in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary w-full">Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
