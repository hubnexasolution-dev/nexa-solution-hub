
import "./Achievements.css";

import certificateImage from "../images/achievements/AI.png";
import awardImage from "../images/achievements/NVTI.jpg";
import paperImage from "../images/achievements/VA.png";

const achievements = [
  {
    type: "CERTIFICATE",
    title: "Professional Certification",
    organization: "Your Issuing Organization",
    description:
      "This certificate recognizes the professional skills, knowledge, and training acquired in the relevant field.",
    image: certificateImage,
    imageAlt: "AI professional certificate",
  },
  {
    type: "Diploma",
    title: "GraphicDesign",
    organization: "NVTI",
    description:
      "A professional diploma recognizing technical training and skills.",
    image: awardImage,
    imageAlt: "NVTI diploma",
  },
  {
    type: "CERTIFICATE",
    title: "VA Certification",
    organization: "Your Issuing Organization",
    description:
      "A certificate recognizing professional Security and acquired skills.",
    image: paperImage,
    imageAlt: "VA certificate",
  },
];

function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">
        <div className="achievements-heading">
          <span className="section-eyebrow">ACHIEVEMENTS</span>

          <h2>Certificates and professional training</h2>

          <p>
            The training, accomplishments, and recognition behind our work.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((item) => (
            <article className="achievement-card" key={item.title}>
              <div className="achievement-image-wrapper">
                <a
                  href={item.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="achievement-image"
                  />
                </a>
              </div>

              <div className="achievement-content">
                <span className="achievement-type">{item.type}</span>

                <h3>{item.title}</h3>

                <p className="achievement-organization">
                  {item.organization}
                </p>

                <p className="achievement-description">
                  {item.description}
                </p>

                <a
                  href={item.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="achievement-link"
                >
                  View {item.type.toLowerCase()} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
