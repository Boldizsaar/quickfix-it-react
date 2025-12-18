import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="stack">
      <div className="hero">
        <h1>QuickFix IT Services</h1>
        <p className="muted">
          Gyors laptop/PC szerviz, kisvállalati IT segítség és egyszerű webes megoldások – érthetően,
          átlátható árazással.
        </p>

        <div className="hero-actions">
          <Link className="btn" to="/services">Szolgáltatások</Link>
          <Link className="btn ghost" to="/contact">Kapcsolat</Link>
        </div>
      </div>
    </section>
  );
}
