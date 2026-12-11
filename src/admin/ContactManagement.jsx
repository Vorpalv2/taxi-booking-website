
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");
import "./ContactManagement.css";
const initialForm = {
  company_name: "RentGo",
  company_description: "",
  phone1: "",
  phone2: "",
  email: "",
  address: "",
  google_map_url: "",
  facebook_url: "",
  instagram_url: "",
  youtube_url: "",
  linkedin_url: "",
  x_url: "",
  logo: "",
};

export default function ContactManagement() {
  const [form, setForm] = useState(initialForm);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = sessionStorage.getItem("adminToken");

  useEffect(() => {
    const loadContact = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/contact`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load contact details.");
        }

        if (data.contact) {
          const contactData = { ...initialForm, ...data.contact };
          setForm(contactData);

          if (contactData.logo) {
            setLogoPreview(
              contactData.logo.startsWith("http")
                ? contactData.logo
                : `${API_URL}${contactData.logo}`
            );
          }
        }
      } catch (err) {
        setError(err.message || "Unable to load contact details.");
      } finally {
        setLoading(false);
      }
    };

    loadContact();
  }, [token]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Logo image must be smaller than 5 MB.");
      return;
    }

    setError("");
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const removeLogo = () => {
    setLogoFile(null);
    setLogoPreview("");
    setForm((previous) => ({ ...previous, logo: "" }));

    const input = document.getElementById("company-logo-upload");
    if (input) input.value = "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key !== "logo") {
          formData.append(key, value ?? "");
        }
      });

      if (logoFile) {
        formData.append("logo", logoFile);
      } else if (!logoPreview) {
        formData.append("remove_logo", "true");
      }

      const response = await fetch(`${API_URL}/api/admin/contact`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save contact details.");
      }

      if (data.contact) {
        setForm({ ...initialForm, ...data.contact });

        if (data.contact.logo) {
          setLogoPreview(
            data.contact.logo.startsWith("http")
              ? data.contact.logo
              : `${API_URL}${data.contact.logo}`
          );
        }

        setLogoFile(null);
      }

      setMessage("Contact details saved successfully.");
    } catch (err) {
      setError(err.message || "Unable to save contact details.");
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { name: "company_name", label: "Company Name", required: true },
    { name: "phone1", label: "Phone Number 1", type: "tel" },
    { name: "phone2", label: "Phone Number 2", type: "tel" },
    { name: "email", label: "Company Email", type: "email" },
    { name: "address", label: "Company Address", full: true },
    { name: "google_map_url", label: "Google Maps Link", type: "url", full: true },
    { name: "facebook_url", label: "Facebook URL", type: "url" },
    { name: "instagram_url", label: "Instagram URL", type: "url" },
    { name: "youtube_url", label: "YouTube URL", type: "url" },
    { name: "linkedin_url", label: "LinkedIn URL", type: "url" },
    { name: "x_url", label: "X (Twitter) URL", type: "url" },
  ];

  if (loading) {
    return <div className="rentgo-content">Loading contact details...</div>;
  }

  return (
    <div className="rentgo-content">
      <div className="rentgo-section-title">
        <div>
          <h2>Contact Us Management</h2>
          <p>Manage your company information in one place.</p>
        </div>
      </div>

      {message && <div className="rentgo-success">{message}</div>}
      {error && <div className="rentgo-error">{error}</div>}

      <section className="rentgo-panel">
        <div className="rentgo-panel-heading">
          <div>
            <h2>Company Contact Details</h2>
            <p>Manage your company logo and contact information.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rentgo-contact-form">

          {/* COMPANY LOGO */}
          <div className="rentgo-logo-upload-section">
            <div className="rentgo-logo-preview">
              {logoPreview ? (
                <img src={logoPreview} alt="Company Logo" />
              ) : (
                <div className="rentgo-logo-placeholder">
                  <span>LOGO</span>
                </div>
              )}
            </div>

            <div className="rentgo-logo-upload-content">
              <h3>Company Logo</h3>
              <p>Upload your company logo. PNG, JPG, WEBP up to 5 MB.</p>

              <div className="rentgo-logo-actions">
                <label
                  htmlFor="company-logo-upload"
                  className="rentgo-logo-upload-btn"
                >
                  Upload Logo
                </label>

                {logoPreview && (
                  <button
                    type="button"
                    className="rentgo-logo-remove-btn"
                    onClick={removeLogo}
                  >
                    Remove Logo
                  </button>
                )}
              </div>

              <input
                type="file"
                id="company-logo-upload"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleLogoChange}
                hidden
              />
            </div>
          </div>

          <div className="rentgo-contact-grid">
            {fields.map((field) => (
              <label
                key={field.name}
                className={field.full ? "rentgo-contact-full" : ""}
              >
                {field.label}{field.required ? " *" : ""}
                <input
                  type={field.type || "text"}
                  name={field.name}
                  value={form[field.name] || ""}
                  onChange={handleChange}
                  required={field.required || false}
                />
              </label>
            ))}

            <label className="rentgo-contact-full">
              Company Description
              <textarea
                name="company_description"
                value={form.company_description || ""}
                onChange={handleChange}
                rows={4}
                placeholder="Tell customers about your company"
              />
            </label>
          </div>

          <button
            type="submit"
            className="rentgo-primary-button"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Contact Details"}
          </button>
        </form>
      </section>
    </div>
  );
}
