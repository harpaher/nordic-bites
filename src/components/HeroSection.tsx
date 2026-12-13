import { Link } from "react-router";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-subtitle">Velkomin á Nordic Bites</p>

          <h1 className="hero-title">Góður matur – góð stund</h1>

          <p className="hero-description">
            Ferskt hráefni, norræn matarmenning og notaleg stemning. Njóttu góðrar máltíðar í hlýlegu og afslöppuðu umhverfi.
          </p>

          <Link to="/matsedill" className="button">
            Skoða matseðil
          </Link>
        </div>
      </div>
    </section>
  );
}
