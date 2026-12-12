
import { useEffect, useState } from "react";
import { useTranslation } from "../context/LanguageContext.jsx";
import "./Navbar.css";

function Navbar() {
  const { language, setLanguage, t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t("nav.home"), href: "#home" },
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.projects"), href: "#projects" },
    { label: t("nav.achievements"), href: "#achievements" },
    { label: t("nav.blog"), href: "#blog" },
  ];

  const languages = ["en", "fr", "rw"];

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeMenu();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="navbar-brand" href="#home" onClick={closeMenu}>
          <span className="navbar-logo" aria-hidden="true">
            N
          </span>
          <span className="navbar-brand-text">
            <span className="navbar-brand-name">Nexa</span>
            <span className="navbar-brand-subtitle">SOLUTION HUB</span>
          </span>
        </a>

        <button
          className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="navbar-menu"
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
        >
          <div className="navbar-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar-link"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar-actions">
            <div className="navbar-language" aria-label="Choose language">
              {languages.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`navbar-language-button ${
                    language === code ? "active" : ""
                  }`}
                  onClick={() => {
                    setLanguage(code);
                    closeMenu();
                  }}
                  aria-pressed={language === code}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href="#booking"
              className="navbar-booking-button"
              onClick={closeMenu}
            >
              {t("nav.booking")}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
