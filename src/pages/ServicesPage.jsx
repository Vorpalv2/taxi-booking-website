
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ServicesPage.css";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch(`${API_URL}/api/services`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load services");
        }

        setServices(
          Array.isArray(data.services) ? data.services : []
        );

        setHeading(data.section_heading || "Our Services");
        setDescription(data.section_description || "");
      } catch (error) {
        console.error("Unable to load services:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, []);

  // Image URL
  const getImageUrl = (path) => {
    if (!path) return "/images/post-1.jpg";

    if (path.startsWith("http")) return path;

    if (path.startsWith("/uploads/")) {
      return `${API_URL}${path}`;
    }

    return path;
  };

  return (
    <main className="services-page">

      {/* PAGE HEADER */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-box">

            <h1>Our Services</h1>

            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>

                <li
                  className="breadcrumb-item active"
                  aria-current="page"
                >
                  Our Services
                </li>
              </ol>
            </nav>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="our-blog our-services services-list-section">
        <div className="container">

          {/* SECTION HEADING */}
          <div className="row section-row">
            <div className="col-lg-12">

              <div className="taxi-services-heading">
                <span className="taxi-services-tag">
                  OUR SERVICES
                </span>

                <h2>{heading || "Our Services"}</h2>

                {/* <p>
                  {description ||
                    "Explore our reliable taxi and travel services for every journey."}
                </p>*/}
                <p>
                               Explore our reliable taxi and travel services for every journey.
                             </p>

              </div>

            </div>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="services-page-message">
              <p>Loading services...</p>
            </div>
          ) : services.length === 0 ? (

            /* EMPTY SERVICES */
            <div className="services-page-empty">
              <h3>Our Services Are Coming Soon!</h3>

              <p>
                We are preparing exciting travel options for you.
                Please visit us again soon.
              </p>
            </div>

          ) : (

            /* SERVICES GRID */
            <div className="services-page-grid">

              {services.map((service, index) => (

                <article
                  className="services-page-card"
                  key={service.id ?? index}
                >

                  {/* IMAGE CLICK - DETAIL PAGE */}
                  <Link
                    to={`/services/${service.id}`}
                    className="services-page-image"
                  >
                    <img
                      src={getImageUrl(service.image)}
                      alt={service.title || "Taxi service"}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "/images/post-1.jpg";
                      }}
                    />

                    <span className="services-image-overlay">
                      View Service →
                    </span>
                  </Link>

                  {/* CARD CONTENT */}
                  <div className="services-page-content">

                    {/* TITLE CLICK - DETAIL PAGE */}
                    <h3>
                      <Link to={`/services/${service.id}`}>
                        {service.title}
                      </Link>
                    </h3>

                    {/* DESCRIPTION */}
                    {/* {service.description && (
                      <p>{service.description}</p>
                    )} */}

                    {/* BUTTON CLICK - DETAIL PAGE */}
                    <Link
                      to={`/services/${service.id}`}
                      className="services-page-btn"
                    >
                      {service.button_text || "View Details"}
                      <span>→</span>
                    </Link>

                  </div>

                </article>

              ))}

            </div>

          )}

        </div>
      </section>

    </main>
  );
}
