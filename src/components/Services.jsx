
import "./Services.css";
import softwareDataImage from "../images/services/Software and Data.jpg";
import digitalMarketingImage from "../images/services/Digital Marketing.jpg";
import businessSupportImage from "../images/services/Business Support.jpg";
import designImage from "../images/services/Design.jpg";

const serviceCategories = [
  {
    title: "Software and Data",
    image: softwareDataImage,
    items: [
      "Web development",
      "Mobile apps",
      "Database design and management",
      "Business systems",
    ],
  },
  {
    title: "Digital Marketing",
    image: digitalMarketingImage,
    items: [
      "Adding your business to Google",
      "SEO",
      "Running ads",
    ],
  },
  {
    title: "Business Support",
    image: businessSupportImage,
    items: [
      "IT consulting",
      "Virtual assistant",
    ],
  },
  {
    title: "Designs",
    image: designImage,
    items: [
      "Product design",
      "Basic desktop publishing",
    ],
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="sections-container">
        <div className="section-heading">
          <span>Our Services</span>
          <h2>What We Offer</h2>
        </div>

        <div className="service-grid">
          {serviceCategories.map((service) => (
            <article
              className="service-card"
              key={service.title}
              style={{
                "--service-image": `url("${service.image}")`,
              }}
            >
              <div className="service-card-content">
                <h3>{service.title}</h3>

                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
