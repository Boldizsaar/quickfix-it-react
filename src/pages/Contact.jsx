import ContactForm from "../components/ContactForm.jsx";

export default function Contact() {
  return (
    <section className="stack">
      <div className="section-head">
        <h2>Kapcsolat</h2>
        <p className="muted">Űrlap validáció + visszajelzés (backend nélkül).</p>
      </div>

      <div className="contact-grid">
        <div className="card">
          <h3>Elérhetőségek</h3>
          <ul className="list">
            <li>E-mail: info@quickfixit.hu</li>
            <li>Telefon: +36 30 123 4567</li>
            <li>Város: Budapest</li>
          </ul>
        </div>

        <div className="card">
          <h3>Üzenetküldés</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
