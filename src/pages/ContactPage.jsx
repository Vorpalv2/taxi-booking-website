
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ContactPage.css";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

export default function ContactPage() {
  const [contact, setContact] = useState({
    company_name: "Harshu Tour and Travels",
    phone1: "",
    phone2: "",
    email: "",
    address: "",
    google_map_url: "",
  });

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    async function fetchContact() {
      try {
        const response = await fetch(`${API_URL}/api/contact`);
        const data = await response.json();

        if (response.ok && data.success && data.contact) {
          setContact((previous) => ({
            ...previous,
            ...data.contact,
          }));
        }
      } catch (error) {
        console.error("Unable to load contact information:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchContact();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!contact.email) {
      setSubmitMessage(
        "Contact email is not configured yet. Please call us instead."
      );
      return;
    }

    const subject = `Contact enquiry from ${formData.fname} ${formData.lname}`;

    const body = [
      `Name: ${formData.fname} ${formData.lname}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    const mailtoUrl =
      `mailto:${contact.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setSubmitMessage("Opening your email application...");
    window.location.href = mailtoUrl;
  }

  const phoneNumbers = [contact.phone1, contact.phone2].filter(Boolean);

  const mapIsEmbed = contact.google_map_url?.includes(
    "google.com/maps/embed"
  );

  return (
    <main className="contact-page">

      {/* Page Header */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="container">
          <div className="contact-hero-content">
            <span className="contact-hero-tag">
              WE ARE HERE TO HELP
            </span>

            <h1>Contact Us</h1>

            <p>
              Get in touch with {contact.company_name || "Harshu Tour and Travels"}.
              We are always ready to assist you with your travel needs.
            </p>

            <nav aria-label="Breadcrumb">
              <ol className="contact-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active">Contact Us</li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-main-section">
        <div className="container">

          <div className="contact-section-heading">
            <span>GET IN TOUCH</span>
            <h2>Let's Plan Your Next Journey</h2>
            <p>
              Have a question or need a cab? Contact our team
              and we will be happy to help you.
            </p>
          </div>

          <div className="row contact-main-row">

            {/* Contact Information */}
            <div className="col-xl-5 col-lg-5">
              <div className="contact-info-panel">

                <div className="contact-info-header">
                  <span>CONTACT DETAILS</span>
                  <h3>We'd Love to Hear From You</h3>
                  <p>
                    Reach out to us for bookings, travel enquiries
                    and any assistance you need.
                  </p>
                </div>

                <div className="contact-detail-list">

                  {phoneNumbers.map((phone, index) => (
                    <a
                      href={`tel:${phone}`}
                      className="contact-detail-card"
                      key={`${phone}-${index}`}
                    >
                      <div className="contact-detail-icon">☎</div>
                      <div>
                        <span>{index === 0 ? "Need Help?" : "Call Us"}</span>
                        <h4>{phone}</h4>
                      </div>
                    </a>
                  ))}

                  {contact.email && (
                    <a
                      href={`mailto:${contact.email}`}
                      className="contact-detail-card"
                    >
                      <div className="contact-detail-icon">✉</div>
                      <div>
                        <span>Email Address</span>
                        <h4>{contact.email}</h4>
                      </div>
                    </a>
                  )}

                  {contact.address && (
                    <div className="contact-detail-card">
                      <div className="contact-detail-icon">⌖</div>
                      <div>
                        <span>Our Address</span>
                        <h4>{contact.address}</h4>
                      </div>
                    </div>
                  )}

                  {loading && <p>Loading contact information...</p>}

                </div>

                <div className="contact-info-bottom">
                  <span>NEED A CAB?</span>
                  <h3>Your Journey Starts With Us.</h3>
                  <Link to="/taxi" className="contact-book-btn">
                    Book Your Cab <span>→</span>
                  </Link>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="col-xl-7 col-lg-7">
              <div className="contact-form-panel">

                <div className="contact-form-heading">
                  <span>SEND US A MESSAGE</span>
                  <h2>Get In Touch With Us</h2>
                  <p>
                    Fill out the form below and tell us how we can help you.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="modern-contact-form">

                  <div className="row">

                    <div className="col-md-6">
                      <div className="contact-input-group">
                        <label>First Name</label>
                        <input
                          type="text"
                          name="fname"
                          placeholder="Enter first name"
                          value={formData.fname}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="contact-input-group">
                        <label>Last Name</label>
                        <input
                          type="text"
                          name="lname"
                          placeholder="Enter last name"
                          value={formData.lname}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="contact-input-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="contact-input-group">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Enter phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="contact-input-group">
                        <label>Your Message</label>
                        <textarea
                          name="message"
                          rows="5"
                          placeholder="Write your message here..."
                          value={formData.message}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <button type="submit" className="contact-submit-btn">
                        Send Message <span>→</span>
                      </button>

                      {submitMessage && (
                        <div className="contact-submit-message" role="status">
                          {submitMessage}
                        </div>
                      )}
                    </div>

                  </div>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="contact-map-section">
        <div className="container">

          <div className="contact-section-heading">
            <span>FIND US</span>
            <h2>Our Location</h2>
            <p>
              Visit us or find our location on Google Maps.
            </p>
          </div>

          <div className="contact-map-box">

            {contact.google_map_url && mapIsEmbed ? (
              <iframe
                src={contact.google_map_url}
                title={`${contact.company_name || "Company"} location map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : contact.google_map_url ? (
              <div className="contact-map-fallback">
                <p>View our location on Google Maps.</p>
                <a
                  href={contact.google_map_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Google Maps →
                </a>
              </div>
            ) : (
              <div className="contact-map-fallback">
                <p>Map not configured yet.</p>
                <span>
                  Add a Google Maps embed URL in Admin Contact Us settings.
                </span>
              </div>
            )}

          </div>
        </div>
      </section>

    </main>
  );
}
