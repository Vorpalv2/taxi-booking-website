
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerManagement from "./BannerManagement";
import AboutManagement from "./AboutManagement";
import ServicesManagement from "./ServicesManagement";
import TaxisManagement from "./TaxisManagement";
import TestimonialsManagement from "./TestimonialsManagement";
import ContactManagement from "./ContactManagement";
import {
  LayoutDashboard,
  Home,
  Info,
  BriefcaseBusiness,
  CalendarDays,
  Users,
  CarFront,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Clock,
  CheckCircle,
  Menu,
  X,
  Phone,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import "./Admin.css";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
{ label: "Banner", icon: Home },
  { label: "About Us", icon: Info },
  { label: "Our Services", icon: BriefcaseBusiness },
  { label: "Our Taxis", icon: CarFront },
  { label: "Testimonials", icon: Users },
  { label: "Bookings", icon: CalendarDays },
  { label: "Customers", icon: Users },
  { label: "Contact Us", icon: Phone },
  { label: "Reports", icon: ChartNoAxesCombined },
  { label: "Settings", icon: Settings },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("Dashboard");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const token = sessionStorage.getItem("adminToken");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    let cancelled = false;

    async function loadBookings() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}/api/admin/bookings`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("adminToken");
          navigate("/admin/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Unable to load bookings.");
        }

        if (!cancelled) {
          setBookings(
            Array.isArray(data.bookings) ? data.bookings : []
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || "Unable to connect to the backend."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBookings();

    return () => {
      cancelled = true;
    };
  }, [navigate, token]);

  const logout = () => {
    sessionStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
  };

  const refreshBookings = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/admin/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("adminToken");
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to refresh bookings.");
      }

      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch (err) {
      setError(err.message || "Could not refresh bookings.");
    } finally {
      setLoading(false);
    }
  };

  const countStatus = (status) =>
    bookings.filter(
      (booking) =>
        String(booking.status || "").toLowerCase() === status
    ).length;

  const pending = countStatus("pending");
  const confirmed = countStatus("confirmed");
  const completed = countStatus("completed");

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: CalendarDays,
      color: "#e9efff",
      iconColor: "#4568d4",
    },
    {
      label: "Pending Bookings",
      value: pending,
      icon: Clock,
      color: "#fff2d8",
      iconColor: "#d18a00",
    },
    {
      label: "Confirmed Rides",
      value: confirmed,
      icon: CheckCircle,
      color: "#dff7e9",
      iconColor: "#168451",
    },
    {
      label: "Completed Rides",
      value: completed,
      icon: CarFront,
      color: "#f1e7ff",
      iconColor: "#8246bd",
    },
  ];

  const openPage = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <div className="rentgo-admin">
      <aside
        className={`rentgo-sidebar ${menuOpen ? "sidebar-open" : ""}`}
      >
        <div className="rentgo-sidebar-brand">
          <span className="rentgo-brand-icon">
            <CarFront size={25} />
          </span>

          <span>
            RentGo<span className="rentgo-brand-dot">.</span>
          </span>

          <button
            type="button"
            className="rentgo-mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="rentgo-nav-heading">WEBSITE MANAGEMENT</p>

        <nav className="rentgo-nav">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              type="button"
              key={label}
              className={`rentgo-nav-item ${
                activePage === label ? "active" : ""
              }`}
              onClick={() => openPage(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="rentgo-sidebar-bottom">
          <div className="rentgo-admin-profile">
            <div className="rentgo-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>RentGo Admin</span>
            </div>
          </div>

          <button
            type="button"
            className="rentgo-logout"
            onClick={logout}
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="rentgo-sidebar-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="rentgo-main">
        <header className="rentgo-topbar">
          <button
            type="button"
            className="rentgo-menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <div>
            <h1>{activePage}</h1>
            <p>Manage your RentGo taxi website from one place.</p>
          </div>

          <div className="rentgo-topbar-right">
            <span className="rentgo-live-dot" />
            Admin Portal
          </div>
        </header>

        {activePage === "Dashboard" && (
          <div className="rentgo-content">
            <div className="rentgo-section-title">
              <div>
                <h2>Dashboard Overview</h2>
                <p>
                  Monitor bookings and your taxi business activity.
                </p>
              </div>

              <button
                type="button"
                className="rentgo-secondary-button"
                onClick={refreshBookings}
                disabled={loading}
              >
                <RefreshCw size={15} />
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {error && (
              <div className="rentgo-error" role="alert">
                {error}
              </div>
            )}

            <div className="rentgo-stats-grid">
              {stats.map(
                ({ label, value, icon: Icon, color, iconColor }) => (
                  <article className="rentgo-stat-card" key={label}>
                    <div
                      className="rentgo-stat-icon"
                      style={{
                        background: color,
                        color: iconColor,
                      }}
                    >
                      <Icon size={23} />
                    </div>

                    <p>{label}</p>
                    <h3>{loading ? "…" : value}</h3>
                    <span>From your booking records</span>
                  </article>
                )
              )}
            </div>

            <section className="rentgo-panel">
              <div className="rentgo-panel-heading">
                <div>
                  <h2>Recent Bookings</h2>
                  <p>Latest taxi booking requests</p>
                </div>

                <button
                  type="button"
                  className="rentgo-secondary-button"
                  onClick={() => openPage("Bookings")}
                >
                  View All
                </button>
              </div>

              {loading ? (
                <p className="rentgo-table-message">
                  Loading bookings...
                </p>
              ) : (
                <BookingTable bookings={bookings.slice(0, 5)} />
              )}
            </section>

            <section className="rentgo-panel rentgo-quick-panel">
              <div className="rentgo-panel-heading">
                <div>
                  <h2>Website Management</h2>
                  <p>Quick access to your website sections</p>
                </div>
              </div>

              <div className="rentgo-quick-grid">
                {[
                  { name: "Home Page", icon: Home },
                  { name: "About Us", icon: Info },
                  { name: "Our Services", icon: BriefcaseBusiness },
                  { name: "Our Taxis", icon: CarFront },
                  { name: "Contact Us", icon: Phone },
                  { name: "Bookings", icon: CalendarDays },
                ].map(({ name, icon: Icon }) => (
                  <button
                    type="button"
                    className="rentgo-quick-link"
                    key={name}
                    onClick={() => openPage(name)}
                  >
                    <Icon size={21} />
                    <span>{name}</span>
                    <ExternalLink size={15} />
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

{activePage === "Banner" && <BannerManagement />}
{activePage === "About Us" && <AboutManagement />}
{activePage === "Our Services" && <ServicesManagement />}
{activePage === "Our Taxis" && <TaxisManagement />}
{activePage === "Testimonials" && <TestimonialsManagement />}
{activePage === "Contact Us" && <ContactManagement />}

{activePage === "Bookings" && (
  <div className="rentgo-content">
    {error && (
      <div className="rentgo-error" role="alert">
        {error}
      </div>
    )}

    <section className="rentgo-panel">
      <div className="rentgo-panel-heading">
        <div>
          <h2>All Bookings</h2>
          <p>Booking records received from your website</p>
        </div>

        <button
          type="button"
          className="rentgo-secondary-button"
          onClick={refreshBookings}
          disabled={loading}
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="rentgo-table-message">
          Loading bookings...
        </p>
      ) : (
        <BookingTable bookings={bookings} />
      )}
    </section>
  </div>
)}

{![
  "Dashboard",
  "Bookings",
  "Banner",
  "About Us",
  "Our Services",
  "Our Taxis",
  "Testimonials",
  "Contact Us"
].includes(activePage) && (
  <div className="rentgo-content">
    <section className="rentgo-panel rentgo-coming-soon">
      <div className="rentgo-stat-icon">
        {activePage === "Home Page" ? (
          <Home size={27} />
        ) : activePage === "About Us" ? (
          <Info size={27} />
        ) : activePage === "Our Services" ? (
          <BriefcaseBusiness size={27} />
        ) : activePage === "Our Taxis" ? (
          <CarFront size={27} />
        ) : activePage === "Customers" ? (
          <Users size={27} />
        ) : activePage === "Contact Us" ? (
          <Phone size={27} />
        ) : activePage === "Reports" ? (
          <ChartNoAxesCombined size={27} />
        ) : (
          <Settings size={27} />
        )}
      </div>

      <h2>{activePage}</h2>

      <p>
        This section is ready for its management features.
        Database editing and saving will be added next.
      </p>

      <span className="rentgo-feature-note">
        Content management setup pending
      </span>
    </section>
  </div>
)}

      </main>
    </div>
  );
}

function BookingTable({ bookings }) {
  if (!bookings.length) {
    return (
      <div className="rentgo-table-message">
        No booking records found yet.
      </div>
    );
  }

  return (
    <div className="rentgo-table-wrap">
      <table className="rentgo-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Pickup Location</th>
            <th>Drop Location</th>
            <th>Pickup Date</th>
            <th>Vehicle</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>#{booking.id}</td>
              <td>{booking.pickup_location}</td>
              <td>{booking.drop_location}</td>
              <td>
                {booking.pickup_datetime
                  ? new Date(
                      booking.pickup_datetime
                    ).toLocaleString("en-IN")
                  : "—"}
              </td>
              <td>{booking.vehicle_type || "—"}</td>
              <td>
                <span
                  className={`rentgo-status status-${String(
                    booking.status || "pending"
                  )
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {booking.status || "Pending"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
