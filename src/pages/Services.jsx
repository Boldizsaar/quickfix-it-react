import ServiceCard from "../components/ServiceCard.jsx";

export default function Services() {
  const services = [
    {
      title: "Laptop / PC javítás",
      price: "9 990 Ft-tól",
      desc: "Alap hibakeresés, tisztítás, szoftveres rendrakás.",
      bullets: ["Lassulás megszüntetése", "Telepítés, frissítés", "Tárhely felszabadítás"],
    },
    {
      title: "Vírusirtás + védelem",
      price: "12 990 Ft-tól",
      desc: "Fertőzések eltávolítása, alap beállítások.",
      bullets: ["Kártevő eltávolítás", "Böngésző rendbetétel", "Alap tippek"],
    },
    {
      title: "Mini weboldal csomag",
      price: "49 990 Ft-tól",
      desc: "Egyszerű landing oldal, mobilbarát megjelenés.",
      bullets: ["1–3 szekció", "Kapcsolati blokk", "Alap SEO struktúra"],
    },
  ];

  return (
    <section className="stack">
      <div className="section-head">
        <h2>Szolgáltatások</h2>
        <p className="muted">Néhány népszerű csomag — demo beadandó.</p>
      </div>

      <div className="cards">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}
