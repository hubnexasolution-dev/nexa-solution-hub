import { useState } from "react";
import "./RemainingSections.css";

import AI from "../images/achievements/AI.png";
import NVTI from "../images/achievements/NVTI.jpg";
import VA from "../images/achievements/VA.png";

const certificates = [
  {
    title: "AI Career Essentials",
    organization: "ALX",
    description:
      "ALX's AI Career Essentials is a beginner-friendly programme, open to people from any field. It teaches you how AI works and how to use AI tools for content, data analysis, and productivity.",
    image: AI,
    year: "",
  },
  {
    type: "DIPLOMA",
    title: "Grahpic Design",
    organization: "NVTI",
    description:
      "Graphic Design trains you to create professional visual work for print and digital media, including branding, typography, packaging, and publication design.",
    image: NVTI,
    year: "",
  },
  {
    title: "Virtual Assistant Certificate",
    organization: "ALX",
    description:
      "A professional certificate that shows you have the skills to support businesses remotely. You learn to manage emails and calendars, organise tasks, communicate with clients, and use the digital tools that modern teams rely on.",
    image: VA,
    year: "",
  },
];

const blogPosts = [
  {
    category: "Technology",
    date: "",
    title: "Is Your Business Invisible Online? Why a Professional Website Matters",
    description:
      "No website, no credibility. See how a professional site helps you earn trust and reach more customers.",
    link: "#",
  },
  {
    category: "Digital Marketing",
    date: "",
    title: "Can Customers Find You on Google? Here's How to Fix That",
    description:
      "When customers search for what you offer, will they find you? Discover simple SEO steps that put your business in front of the right people.",
    link: "#",
  },
  {
    category: "Business Support",
    date: "",
    title: "How Digital Tools Can Improve Business Productivity",
    description:
      "Explore how digital solutions can simplify daily operations and save valuable time.",
    link: "#",
  },
];

const testimonials = [
  {
    message: "Working with Nexa Solution Hub was a great experience. Their innovative approach, attention to detail, and dedication made the entire process smooth and efficient.",
    name: "Sackie",
    role: "Designs, Sackie's Glossary",
  },
  {
    message: "Nexa Solution Hub exceeded our expectations with their professionalism, creativity, and commitment to quality. Their team understood our needs and delivered outstanding results.",
    name: "Justine Uwase",
    role: "Designs, DeepLight Technologies",
  },
  {
    message: "We are impressed by the quality of service and the level of support provided by Nexa Solution Hub. They are reliable, professional, and truly committed to helping businesses succeed.",
  name: "Sophie",
    role: "Landing Page, TradeTech",
  },
];

function Achievements() {
  return (
    <section
      className="remaining-section achievements-section"
      id="achievements"
    >
      <div className="remaining-container">
        <div className="remaining-section-heading">
          <span className="remaining-eyebrow">ACHIEVEMENTS</span>
          <h2>Certificates, awards and papers</h2>
          <p>The training and recognition behind our work.</p>
        </div>

        <div className="achievements-grid">
          {certificates.map((certificate) => (
            <article
              className="certificate-card"
              key={certificate.title}
            >
              <div className="certificate-image-frame">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="certificate-image"
                />
              </div>

              <div className="certificate-content">
                <span className="certificate-type">
                  {certificate.type ?? "CERTIFICATE"}
                </span>

                <h3>{certificate.title}</h3>

                <p className="certificate-organization">
                  {certificate.organization}
                </p>

                <p className="certificate-description">
                  {certificate.description}
                </p>

                <div className="certificate-footer">
                  {certificate.year && (
                    <span className="certificate-year">
                      {certificate.year}
                    </span>
                  )}

                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link"
                  >
                    View {certificate.type?.toLowerCase() ?? "certificate"}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section
      className="remaining-section testimonials-section"
      id="testimonials"
    >
      <div className="remaining-container">
        <div className="remaining-section-heading testimonials-heading">
          <span className="remaining-eyebrow">TESTIMONIES</span>
          <h2>What clients say</h2>
          <p>
            Real experiences. Meaningful partnerships. Better results.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article
              className="testimonial-card"
              key={`${testimonial.name}-${index}`}
              style={{ "--testimonial-index": index }}
            >
              <div
                className="testimonial-card-accent"
                aria-hidden="true"
              />

              <div
                className="testimonial-quote-mark"
                aria-hidden="true"
              >
                “
              </div>

              <p className="testimonial-message">
                {testimonial.message}
              </p>

              <div className="testimonial-card-divider" />

              <div className="testimonial-client">
                <div
                  className="testimonial-avatar"
                  aria-hidden="true"
                >
                  {testimonial.name.charAt(0)}
                </div>

                <div className="testimonial-client-details">
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="remaining-section blog-section" id="blog">
      <div className="remaining-container">
        <div className="blog-heading-row">
          <div className="remaining-section-heading blog-heading">
            <span className="remaining-eyebrow">OUR BLOG</span>
            <h2>Insights for a smarter business</h2>
            <p>
              Discover practical ideas, digital trends, and strategies to help
              your business grow.
            </p>
          </div>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article
              className="blog-card"
              key={post.title}
              style={{ "--blog-index": index }}
            >
              <div className="blog-card-top">
                <span className="blog-category">
                  {post.category}
                </span>

                <span className="blog-card-number">
                  0{index + 1}
                </span>
              </div>

              <div className="blog-card-content">
                <h3>{post.title}</h3>

                <p>{post.description}</p>
              </div>

              <div className="blog-card-bottom">
                <span className="blog-card-brand">
                  NEXA <span>INSIGHTS</span>
                </span>

                <div className="blog-card-decoration" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [submissionMessage, setSubmissionMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setIsSubmitting(true);
    setSubmissionStatus("");
    setSubmissionMessage("");

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        setSubmissionStatus("error");
        setSubmissionMessage(
          "We couldn't send your inquiry. Please check your details and try again."
        );
        return;
      }

      form.reset();
      setSubmissionStatus("success");
      setSubmissionMessage(
        "Your inquiry was sent successfully. We'll be in touch soon."
      );
    } catch (error) {
      console.error("Project inquiry submission failed:", error);
      setSubmissionStatus("error");
      setSubmissionMessage(
        "We couldn't send your inquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="remaining-section booking-section" id="booking">
      <div className="remaining-container booking-layout">
        {/* Booking information */}
        <div className="booking-info">
          <span className="remaining-eyebrow booking-eyebrow">
            LET'S WORK TOGETHER
          </span>

          <h2>
            Have a project in mind?
            <span> Let's make it happen.</span>
          </h2>

          <p className="booking-description">
            Whether you need a website, digital marketing, business support,
            or a custom digital solution, Nexa Solution Hub is ready to help
            turn your ideas into reality.
          </p>

          <div className="booking-contact">
            <a
              href="mailto:hubnexasolution@gmail.com"
              className="booking-contact-card"
            >
              <div className="booking-contact-icon" aria-hidden="true">
              </div>

              <div className="booking-contact-details">
                <span className="booking-contact-label">EMAIL US</span>
                <strong> hubnexasolution@gmail.com</strong>
              </div>
            </a>

            <a
              href="https://wa.me/message/JFOIJ3IB4HQLL1"
              target="_blank"
              rel="noopener noreferrer"
              className="booking-contact-card"
            >
              <div className="booking-contact-icon" aria-hidden="true">
              </div>

              <div className="booking-contact-details">
                <span className="booking-contact-label">CHAT WITH US</span>
                <strong>+231 88 853 0708</strong>
              </div>
            </a>
          </div>

          <div className="booking-note">
            <span className="booking-note-dot" />
            <p>We typically respond to inquiries as soon as possible.</p>
          </div>
        </div>

        {/* Booking form */}
        <form
          className="booking-form"
          action="https://formspree.io/f/mzegdgyq"
          method="POST"
          onSubmit={handleSubmit}
          aria-busy={isSubmitting}
        >
          <div className="booking-form-header">
            <span className="booking-form-step">PROJECT INQUIRY</span>
            <h3>Tell us about your project</h3>
            <p>Complete the form below and let's get started.</p>
          </div>

          <div className="booking-form-group full-width">
            <label htmlFor="booking-name">Full name</label>
            <input
              type="text"
              id="booking-name"
              name="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="booking-form-row">
            <div className="booking-form-group">
              <label htmlFor="booking-email">Email address</label>
              <input
                type="email"
                id="booking-email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="booking-form-group">
              <label htmlFor="booking-phone">Phone number</label>
              <input
                type="tel"
                id="booking-phone"
                name="phone"
                placeholder="+250..."
              />
            </div>
          </div>

          <div className="booking-form-row">
            <div className="booking-form-group">
              <label htmlFor="booking-service">Service needed</label>
              <select
                id="booking-service"
                name="service"
                required
              >
                <option value="">Choose a service</option>
                <option value="Software and Data">
                  Software and Data
                </option>
                <option value="Digital Marketing">
                  Digital Marketing
                </option>
                <option value="Business Support">
                  Business Support
                </option>
                <option value="Design">Design</option>
              </select>
            </div>

            <div className="booking-form-group">
              <label htmlFor="booking-date">Preferred date</label>
              <input
                type="date"
                id="booking-date"
                name="preferred_date"
                required
              />
            </div>
          </div>

          <div className="booking-form-group full-width">
            <label htmlFor="booking-message">Project details</label>
            <textarea
              id="booking-message"
              name="message"
              rows="4"
              placeholder="Briefly describe your project, goals, or what you need help with..."
              required
            />
          </div>

          <button
            type="submit"
            className="booking-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send project inquiry"}
            {!isSubmitting && <span aria-hidden="true">↗</span>}
          </button>

          {submissionMessage && (
            <p
              className={`booking-form-status booking-form-status-${submissionStatus}`}
              role={submissionStatus === "error" ? "alert" : "status"}
            >
              {submissionMessage}
            </p>
          )}

          <p className="booking-form-footnote">
            Your information will only be used to respond to your inquiry.
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="remaining-footer">
      <div className="remaining-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Nexa Solution Hub</h3>
            <p>
              We help businesses grow through practical digital solutions,
              creative design, and reliable business support.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <h4>Quick links</h4>
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#blog">Blog</a>
          </nav>

          <nav className="footer-socials" aria-label="Social media">
            <h4>Follow us</h4>
            <a
              href="https://www.facebook.com/share/1BYji7vo79/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a
              href="https://wa.me/message/JFOIJ3IB4HQLL1"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/nexas_hub?evlk=eTA0NmhlcXc2NmM3&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Nexa Solution Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function RemainingSections() {
  return (
    <>
      <Achievements />
      <Testimonials />
      <Blog />
      <Booking />
      <Footer />
    </>
  );
}

export default RemainingSections;
