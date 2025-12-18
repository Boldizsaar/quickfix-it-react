export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {year} QuickFix IT Services</p>
        <p className="muted">Demo beadandó – nincs valódi backend.</p>
      </div>
    </footer>
  );
}
