
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

const emptyBanner = {
  title: "",
  subtitle: "",
  description: "",
  image_path: "",
  button_text: "Contact Us",
  button_link: "/contact",
  is_active: true,
};

export default function BannerManagement() {
  const token = sessionStorage.getItem("adminToken");

  const [banners, setBanners] = useState([]);
  const [form, setForm] = useState(emptyBanner);
  const [editingId, setEditingId] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  // API request helper
  async function request(url, options = {}) {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.body && !(options.body instanceof FormData)
          ? { "Content-Type": "application/json" }
          : {}),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  }

  // Load all banners
  async function loadBanners() {
    setLoading(true);

    try {
      const data = await request("/api/admin/banners");
      setBanners(data.banners || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBanners();
  }, []);

  // Handle text fields
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Select image
  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      setMessage("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    setMessage("");
  }

  // Reset form
  function resetForm() {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setForm({ ...emptyBanner });
    setEditingId(null);
    setSelectedImage(null);
    setImagePreview("");
  }

  // Upload image
  async function uploadImage() {
    if (!selectedImage) {
      return form.image_path;
    }

    setUploading(true);

    try {
      const uploadData = new FormData();
      uploadData.append("image", selectedImage);

      const result = await request("/api/admin/banners/upload", {
        method: "POST",
        body: uploadData,
      });

      return result.image_path;
    } finally {
      setUploading(false);
    }
  }

  // Add or update banner
  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      if (!form.image_path && !selectedImage) {
        throw new Error("Please select a banner image.");
      }

      const imagePath = await uploadImage();

      const existingBanner = banners.find(
        (item) => item.id === editingId
      );

      const payload = {
        ...form,
        image_path: imagePath,

        // New banner Active, edited banner keeps its status
        is_active: editingId
          ? Boolean(existingBanner?.is_active)
          : true,
      };

      const result = await request(
        editingId
          ? `/api/admin/banners/${editingId}`
          : "/api/admin/banners",
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        }
      );

      setMessage(result.message || "Banner saved successfully.");

      resetForm();
      await loadBanners();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  // Edit banner
  function editBanner(banner) {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setEditingId(banner.id);
    setSelectedImage(null);
    setImagePreview("");

    setForm({
      title: banner.title || "",
      subtitle: banner.subtitle || "",
      description: banner.description || "",
      image_path: banner.image_path || "",
      button_text: banner.button_text || "Contact Us",
      button_link: banner.button_link || "/contact",
      is_active: Boolean(banner.is_active),
    });

    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Activate banner without deactivating other banners
  async function activateBanner(banner) {
    setMessage("");

    try {
      await request(`/api/admin/banners/${banner.id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: banner.title,
          subtitle: banner.subtitle || "",
          description: banner.description || "",
          image_path: banner.image_path,
          button_text: banner.button_text || "Contact Us",
          button_link: banner.button_link || "/contact",
          is_active: true,
        }),
      });

      setMessage("Banner activated successfully!");
      await loadBanners();
    } catch (error) {
      setMessage(error.message);
    }
  }

  // Deactivate banner individually
  async function deactivateBanner(banner) {
    setMessage("");

    try {
      await request(`/api/admin/banners/${banner.id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: banner.title,
          subtitle: banner.subtitle || "",
          description: banner.description || "",
          image_path: banner.image_path,
          button_text: banner.button_text || "Contact Us",
          button_link: banner.button_link || "/contact",
          is_active: false,
        }),
      });

      setMessage("Banner deactivated successfully!");
      await loadBanners();
    } catch (error) {
      setMessage(error.message);
    }
  }

  // Delete banner
  async function deleteBanner(banner) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${banner.title}"?`
    );

    if (!confirmed) return;

    try {
      const result = await request(
        `/api/admin/banners/${banner.id}`,
        { method: "DELETE" }
      );

      setMessage(result.message || "Banner deleted.");

      if (editingId === banner.id) {
        resetForm();
      }

      await loadBanners();
    } catch (error) {
      setMessage(error.message);
    }
  }

  // Image URL helper
  function getImageUrl(imagePath) {
    if (!imagePath) return "";

    if (
      imagePath.startsWith("http://") ||
      imagePath.startsWith("https://") ||
      imagePath.startsWith("blob:")
    ) {
      return imagePath;
    }

    return `${API_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
  }

  const fieldStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #d9deea",
    borderRadius: "8px",
    marginTop: "6px",
    boxSizing: "border-box",
    font: "inherit",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "16px",
    fontWeight: 600,
  };

  const buttonStyle = {
    padding: "10px 16px",
    border: "1px solid #d9deea",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#fff",
    fontWeight: 600,
  };

  return (
    <div className="rentgo-content">

      {/* Add / Edit Banner Form */}
      <section
        className="rentgo-panel"
        style={{ marginBottom: 24 }}
      >
        <div className="rentgo-panel-heading">
          <div>
            <h2>{editingId ? "Edit Banner" : "Add New Banner"}</h2>
            <p>
              Upload and manage the banners displayed on your website.
            </p>
          </div>
        </div>

        {message && (
          <p
            role="status"
            style={{
              padding: 12,
              overflowWrap: "anywhere",
              background: "#f5f7fa",
              borderRadius: 8,
            }}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>
            Banner Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              style={fieldStyle}
              required
              maxLength={300}
            />
          </label>

          <label style={labelStyle}>
            Subtitle
            <input
              name="subtitle"
              value={form.subtitle}
              onChange={handleChange}
              style={fieldStyle}
              maxLength={200}
            />
          </label>

          <label style={labelStyle}>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              style={fieldStyle}
              rows={4}
            />
          </label>

          {/* Image Upload */}
          <label style={labelStyle}>
            Upload Banner Image *
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              style={fieldStyle}
              required={!form.image_path}
            />

            <small
              style={{
                display: "block",
                marginTop: 6,
                color: "#666",
                fontWeight: 400,
              }}
            >
              JPG, PNG or WEBP. Maximum size: 5 MB.
            </small>
          </label>

          {/* Image Preview */}
          {(imagePreview || form.image_path) && (
            <div style={{ marginBottom: 16 }}>
              <p>Image Preview</p>

              <img
                src={imagePreview || getImageUrl(form.image_path)}
                alt="Banner preview"
                style={{
                  display: "block",
                  width: "100%",
                  maxWidth: 500,
                  maxHeight: 220,
                  objectFit: "cover",
                  borderRadius: 10,
                }}
              />
            </div>
          )}

          <label style={labelStyle}>
            Button Text
            <input
              name="button_text"
              value={form.button_text}
              onChange={handleChange}
              style={fieldStyle}
              maxLength={100}
              placeholder="Contact Us"
            />
          </label>

          <label style={labelStyle}>
            Button Link
            <input
              name="button_link"
              value={form.button_link}
              onChange={handleChange}
              style={fieldStyle}
              maxLength={300}
              placeholder="/contact"
            />

            <small
              style={{
                display: "block",
                marginTop: 6,
                color: "#666",
                fontWeight: 400,
              }}
            >
              Contact page ke liye /contact enter karein.
            </small>
          </label>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <button
              type="submit"
              style={buttonStyle}
              disabled={saving || uploading}
            >
              {uploading
                ? "Uploading Image..."
                : saving
                  ? "Saving..."
                  : editingId
                    ? "Update Banner"
                    : "Add Banner"}
            </button>

            {editingId && (
              <button
                type="button"
                style={buttonStyle}
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      {/* All Banners */}
      <section className="rentgo-panel">
        <div className="rentgo-panel-heading">
          <div>
            <h2>All Banners</h2>
            <p>View, activate, deactivate, edit or delete banners.</p>
          </div>

          <button
            type="button"
            style={buttonStyle}
            onClick={loadBanners}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading banners...</p>
        ) : banners.length === 0 ? (
          <p>No banners found. Add your first banner above.</p>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {banners.map((banner) => (
              <article
                key={banner.id}
                style={{
                  border: "1px solid #e0e4ed",
                  borderRadius: 12,
                  padding: 16,
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <img
                  src={getImageUrl(banner.image_path)}
                  alt={banner.title}
                  style={{
                    width: 160,
                    height: 100,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />

                <div
                  style={{
                    flex: "1 1 220px",
                    minWidth: 0,
                  }}
                >
                  <h3>{banner.title}</h3>
                  <p>{banner.subtitle}</p>

                  <span
                    style={{
                      color: banner.is_active ? "green" : "red",
                      fontWeight: 600,
                    }}
                  >
                    {banner.is_active ? "Active" : "Inactive"}
                  </span>

                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      marginTop: 12,
                    }}
                  >
                    {!banner.is_active ? (
                      <button
                        type="button"
                        style={buttonStyle}
                        onClick={() => activateBanner(banner)}
                      >
                        Set Active
                      </button>
                    ) : (
                      <button
                        type="button"
                        style={buttonStyle}
                        onClick={() => deactivateBanner(banner)}
                      >
                        Deactivate
                      </button>
                    )}

                    <button
                      type="button"
                      style={buttonStyle}
                      onClick={() => editBanner(banner)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      style={buttonStyle}
                      onClick={() => deleteBanner(banner)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
