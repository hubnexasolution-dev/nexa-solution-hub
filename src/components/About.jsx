
import { useTranslation } from "../context/LanguageContext.jsx";
import aboutImage from "../images/Ad nexa.jpg";
import companyLogo from "../images/logo.jpeg";
import "./About.css";

function About() {
  const { t } = useTranslation();

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image-wrapper">
          <img
            src={aboutImage}
            alt="Nexa Solution Hub storefront"
            className="about-image"
          />

          <div className="about-image-badge">
            <img
              src={companyLogo}
              alt="Nexa Solution Hub logo"
              className="about-badge-logo"
            />

            <div className="about-badge-text">
              <strong>Nexa Solution Hub</strong>
              <span>Your Partner in Digital and Business Growth</span>
            </div>
          </div>
        </div>

        <div className="about-content">
          <span className="about-eyebrow">
            {t("about.eyebrow")}
          </span>

          <h2>{t("about.title")}</h2>

          <p className="about-description">
            {t("about.description")}
          </p>

          <p className="about-approach">
            {t("about.approach")}
          </p>

         

<a
  className="about-download-button"
  href="/documents/COMPANY%2520PROFILE%2520NEXA%2520SOLUTION%2520HUB.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  {t("about.download")}
</a>


        </div>
      </div>
    </section>
  );
}

export default About;
