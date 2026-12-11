
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

const emptyForm = {
  name: "",
  location: "",
  review: "",
  image: "",
  rating: 5,
};

export default function TestimonialsManagement() {
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = sessionStorage.getItem("adminToken");

  const authHeaders = {
    Authorization: `Bearer ${token}`,
  };

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    if (image.startsWith("/uploads/")) {
      return `${API_URL}${image}`;
    }

    return image;
  };

  const loadTestimonials = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/admin/testimonials`, {
        headers: authHeaders,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load testimonials.");
      }

      setTestimonials(
        Array.isArray(data.testimonials) ? data.testimonials : []
      );
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
    // Load once when this component mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "rating" ? Number(value) : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
    setError("");
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setMessage("");
    setError("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/admin/banners/upload`,
        {
          method: "POST",
          headers: authHeaders,
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed.");
      }

      setForm((previous) => ({
        ...previous,
        image: data.image_path,
      }));

      setMessage("Image uploaded successfully.");
    } catch (err) {
      setError(err.message || "Unable to upload image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!form.name.trim() || !form.review.trim()) {
      setError("Please enter the customer name and review.");
      return;
    }

    setSaving(true);

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `${API_URL}/api/admin/testimonials/${editingId}`
          : `${API_URL}/api/admin/testimonials`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            ...authHeaders,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save testimonial.");
      }

      setMessage(
        isEditing
          ? "Testimonial updated successfully."
          : "Testimonial added successfully."
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadTestimonials();
    } catch (err) {
      setError(err.message || "Unable to save testimonial.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (testimonial) => {
    setEditingId(testimonial.id);

    setForm({
      name: testimonial.name || "",
      location: testimonial.location || "",
      review: testimonial.review || "",
      image: testimonial.image || "",
      rating: Number(testimonial.rating) || 5,
    });

    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?"
    );

    if (!confirmed) return;

    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/testimonials/${id}`,
        {
          method: "DELETE",
          headers: authHeaders,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete testimonial.");
      }

      setTestimonials((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        setForm(emptyForm);
        setEditingId(null);
      }

      setMessage("Testimonial deleted successfully.");
    } catch (err) {
      setError(err.message || "Unable to delete testimonial.");
    }
  };

  return (
    <div className="rentgo-content">
      <div className="rentgo-section-title">
        <div>
          <h2>Testimonials Management</h2>
          <p>Manage customer photos, reviews, locations and ratings.</p>
        </div>

        <button
          type="button"
          className="rentgo-secondary-button"
          onClick={loadTestimonials}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {message && (
        <div className="rentgo-success" role="status">
          {message}
        </div>
      )}

      {error && (
        <div className="rentgo-error" role="alert">
          {error}
        </div>
      )}

      <section className="rentgo-panel">
        <div className="rentgo-panel-heading">
          <div>
            <h2>{editingId !== null ? "Edit Testimonial" : "Add Testimonial"}</h2>
            <p>Fields marked with * are required.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rentgo-testimonial-form">
          <div className="rentgo-testimonial-grid">
            <label>
              Customer Name *
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter customer name"
                required
              />
            </label>

            <label>
              Location
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Delhi, Noida"
              />
            </label>

            <label>
              Rating *
              <select
                name="rating"
                value={form.rating}
                onChange={handleChange}
                required
              >
                <option value={5}>5 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={2}>2 Stars</option>
                <option value={1}>1 Star</option>
              </select>
            </label>

            <label>
              Customer Image
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={uploading}
              />
              <small>JPG, PNG or WEBP; maximum 5 MB.</small>
            </label>

            <label className="rentgo-testimonial-review">
              Customer Review *
              <textarea
                name="review"
                value={form.review}
                onChange={handleChange}
                placeholder="Enter customer feedback"
                rows={4}
                required
              />
            </label>
          </div>

          {form.image && (
            <div className="rentgo-testimonial-image-preview">
              <img
                src={getImageUrl(form.image)}
                alt="Customer preview"
              />
              <span>Selected customer image</span>
            </div>
          )}

          <label className="rentgo-testimonial-image-path">
            Image Path
            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="/uploads/customer-image.webp"
            />
          </label>

          <div className="rentgo-testimonial-actions">
            <button
              type="submit"
              className="rentgo-primary-button"
              disabled={saving || uploading}
            >
              {uploading
                ? "Uploading image..."
                : saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Testimonial"
                    : "Add Testimonial"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="rentgo-secondary-button"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="rentgo-panel">
        <div className="rentgo-panel-heading">
          <div>
            <h2>Customer Testimonials</h2>
            <p>{testimonials.length} testimonial(s)</p>
          </div>
        </div>

        {loading ? (
          <p className="rentgo-table-message">Loading testimonials...</p>
        ) : testimonials.length === 0 ? (
          <p className="rentgo-table-message">
            No testimonials found. Add your first customer review above.
          </p>
        ) : (
          <div className="rentgo-testimonial-list">
            {testimonials.map((testimonial) => (
              <article
                className="rentgo-testimonial-card"
                key={testimonial.id}
              >
                <div className="rentgo-testimonial-card-header">
                  {testimonial.image ? (
                    <img
                      className="rentgo-testimonial-avatar"
                      src={getImageUrl(testimonial.image)}
                      alt={testimonial.name}
                    />
                  ) : (
                    <div className="rentgo-testimonial-avatar-placeholder">
                      {testimonial.name?.charAt(0)?.toUpperCase() || "C"}
                    </div>
                  )}

                  <div className="rentgo-testimonial-customer">
                    <h3>{testimonial.name}</h3>
                    <p>{testimonial.location || "Location not provided"}</p>
                    <div
                      className="rentgo-testimonial-stars"
                      aria-label={`${testimonial.rating} out of 5 stars`}
                    >
                      {"★".repeat(Number(testimonial.rating) || 0)}
                      {"☆".repeat(5 - (Number(testimonial.rating) || 0))}
                    </div>
                  </div>
                </div>

                <p className="rentgo-testimonial-review-text">
                  {testimonial.review}
                </p>

                <div className="rentgo-testimonial-actions">
                  <button
                    type="button"
                    className="rentgo-secondary-button"
                    onClick={() => handleEdit(testimonial)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="rentgo-testimonial-delete"
                    onClick={() => handleDelete(testimonial.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
