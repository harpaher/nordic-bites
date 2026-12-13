export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-contact">
          <h2>Nordic Bites</h2>
          <p>Góður matur – góð stund</p>
          <address>
            <p>Matarvegur 12, 101 Reykjavík</p>
            <p>
              <a href="tel:5554321">555-4321</a>
            </p>
            <p>
              <a href="mailto:info@nordicbites.is">info@nordicbites.is</a>
            </p>
          </address>
        </div>

        <div className="footer-hours">
          <h2>Opnunartímar</h2>
          <p>Mán–fim: 11:30–21:00</p>
          <p>Fös–lau: 11:30–22:00</p>
          <p>Sun: 12:00–21:00</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Nordic Bites</p>
      </div>
    </footer>
  );
}
