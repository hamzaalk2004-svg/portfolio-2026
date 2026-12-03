import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { profile } from "../data/profile";

const links = [
  { to: "/a-propos", label: "À propos" },
  { to: "/parcours", label: "Parcours" },
  { to: "/competences", label: "Compétences" },
  { to: "/projets", label: "Projets" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={close}>
        {profile.name}
      </Link>

      <button
        className="burger"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>

      <nav className={open ? "open" : ""}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            onClick={close}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {l.label}
          </NavLink>
        ))}
        <Link to="/cv" className="cv-btn" onClick={close}>
          CV
        </Link>
      </nav>
    </header>
  );
}