import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <div className="brand">
          <span className="brand-mark">QF</span>
          <div>
            <div className="brand-name">QuickFix IT</div>
            <div className="brand-tag">Gyors, korrekt, átlátható</div>
          </div>
        </div>

        <nav className="nav-links" aria-label="Fő navigáció">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Főoldal
          </NavLink>
          <NavLink to="/services" className={({ isActive }) => (isActive ? "active" : "")}>
            Szolgáltatások
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
            Kapcsolat
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
