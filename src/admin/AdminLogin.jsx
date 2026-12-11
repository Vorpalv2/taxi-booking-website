
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CarFront, ShieldCheck, ArrowRight } from "lucide-react";
import "./Admin.css";

const API_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? "http://localhost:5001" : "");

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed. Please try again.");
      }

      if (!data.token) {
        throw new Error("Login API did not return an authentication token.");
      }

      sessionStorage.setItem("adminToken", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Server se connection nahi ho raha. Backend check karein."
          : err.message
      );
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-decoration decoration-one" />
      <div className="admin-login-decoration decoration-two" />

      <section className="admin-login-card">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <CarFront size={30} strokeWidth={2.5} />
          </div>
          <h1>RentGo<span>.</span></h1>
          <p>Taxi Management Portal</p>
        </div>

        <div className="admin-login-heading">
          <div className="admin-shield">
            <ShieldCheck size={25} />
          </div>
          <h2>Welcome Back!</h2>
          <p>Sign in to manage your taxi business.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email Address</label>
          <input
            id="admin-email"
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

          <div className="admin-password-label">
            <label htmlFor="admin-password">Password</label>
          </div>

          <input
            id="admin-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <label className="admin-show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>

          {error && (
            <div className="admin-login-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="admin-login-button">
            Sign In to Dashboard
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="admin-login-security">
          <ShieldCheck size={16} />
          <span>Authorized administrators only</span>
        </div>
      </section>

      <footer className="admin-login-footer">
        © 2026 RentGo. Taxi Management System
      </footer>
    </main>
  );
}
