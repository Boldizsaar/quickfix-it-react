
export default function ServiceCard({ title, price, desc, bullets }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3>{title}</h3>
        <span className="badge">{price}</span>
      </div>

      <p className="muted">{desc}</p>

      <ul className="list">
        {bullets.map((b, idx) => (
          <li key={idx}>{b}</li>
        ))}
      </ul>
    </article>
  );
}
