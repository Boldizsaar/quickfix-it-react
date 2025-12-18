import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setSent(false);
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Kérlek add meg a neved.";
    if (!form.email.trim()) nextErrors.email = "Kérlek add meg az emailed.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      nextErrors.email = "Adj meg egy érvényes email címet.";

    if (!form.message.trim()) nextErrors.message = "Írj egy rövid üzenetet (min. 5 karakter).";
    else if (form.message.trim().length < 5)
      nextErrors.message = "Az üzenet túl rövid (min. 5 karakter).";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSent(true);
    alert(`Köszönjük, ${form.name}! Megkaptuk az üzeneted.`);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Név</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Pl. Kovács Péter"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <small className="error">{errors.name}</small>}
      </div>

      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="pl. peter@email.com"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <small className="error">{errors.email}</small>}
      </div>

      <div className="field">
        <label htmlFor="message">Üzenet</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Miben segíthetünk?"
          value={form.message}
          onChange={handleChange}
        />
        {errors.message && <small className="error">{errors.message}</small>}
      </div>

      <button className="btn" type="submit">Üzenet küldése</button>
      {sent && <p className="success">✅ Üzenet elküldve (demo).</p>}
    </form>
  );
}
