
import { useTranslation } from "../context/LanguageContext.jsx";
import heroImage from "../images/hero.jpeg";
import companyLogo from "../images/logo.jpeg";
import "./Hero.css";

function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow">{t("hero.eyebrow")}</p>

          <h1 className="hero-title">{t("hero.title")}</h1>

          <p className="hero-description">{t("hero.description")}</p>

          <div className="hero-actions">
            <a href="#booking" className="hero-button hero-button-primary">
              {t("hero.contact")}
            </a>

            <a href="#services" className="hero-button hero-button-outline">
              {t("nav.services")}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={heroImage}
            alt="Nexa Solution Hub storefront"
            className="hero-image"
          />

          <div className="hero-image-overlay" aria-hidden="true" />

          <div className="hero-logo-card">
            <img
              src={companyLogo}
              alt="Nexa Solution Hub logo"
              className="hero-company-logo"
            />
          </div>

          <div className="hero-floating-label" aria-hidden="true">
            <span className="hero-label-dot" />
            <span>Nexa Solution Hub</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
