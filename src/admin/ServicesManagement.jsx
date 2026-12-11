
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

const emptyService = {
  title: "",
  description: "",
  image: "",
  link: "/booking",
  button_text: "Book Now",
};

export default function ServicesManagement() {
  const [services, setServices] = useState([]);

  // Services section heading and description
  const [sectionHeading, setSectionHeading] = useState("");
  const [sectionDescription, setSectionDescription] = useState("");

  const [form, setForm] = useState(emptyService);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingHeading, setSavingHeading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = () => sessionStorage.getItem("adminToken");

  // Image URL
  const getImageUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    if (path.startsWith("/uploads/")) return `${API_URL}${path}`;
    return path;
  };

  // Load services and section content
  const loadServices = async () => {
    setLoading(true);
    setError("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      const response = await fetch(`${API_URL}/api/admin/services`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Services load nahi hui.");
      }

      setServices(Array.isArray(data.services) ? data.services : []);

      // Load heading and description
      setSectionHeading(data.section_heading || "");
      setSectionDescription(data.section_description || "");

    } catch (err) {
      setError(err.message || "Server se connection nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  // Handle service form changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Sirf JPG, PNG ya WEBP image select karein.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image ka size 5 MB se kam hona chahiye.");
      event.target.value = "";
      return;
    }

    setImageFile(file);
    setError("");
    setMessage("");
  };

  // Reset service form
  const resetForm = () => {
    setForm(emptyService);
    setEditingId(null);
    setImageFile(null);
    setError("");
    setMessage("");
  };

  // Edit service
  const handleEdit = (service) => {
    setForm({
      title: service.title || "",
      description: service.description || "",
      image: service.image || "",
      link: service.link || "/booking",
      button_text: service.button_text || "Book Now",
    });

    setEditingId(service.id);
    setImageFile(null);
    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Save section heading and description
  const saveSectionHeading = async () => {
    setSavingHeading(true);
    setError("");
    setMessage("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/services/heading`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            section_heading: sectionHeading,
            section_description: sectionDescription,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Heading save nahi hui.");
      }

      setSectionHeading(data.settings.section_heading || "");
      setSectionDescription(data.settings.section_description || "");

      setMessage("Services section content successfully updated!");

    } catch (err) {
      setError(err.message || "Heading save nahi hui.");
    } finally {
      setSavingHeading(false);
    }
  };

  // Add or update service
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      let imagePath = form.image;

      // Upload selected image
      if (imageFile) {
        const uploadForm = new FormData();
        uploadForm.append("image", imageFile);

        const uploadResponse = await fetch(
          `${API_URL}/api/admin/banners/upload`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: uploadForm,
          }
        );

        const uploadData = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadData.success) {
          throw new Error(
            uploadData.message || "Image upload nahi ho payi."
          );
        }

        imagePath = uploadData.image_path;
      }

      const payload = {
        ...form,
        image: imagePath,
      };

      const url = editingId
        ? `${API_URL}/api/admin/services/${editingId}`
        : `${API_URL}/api/admin/services`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Service save nahi hui.");
      }

      setMessage(
        editingId
          ? "Service successfully update ho gayi!"
          : "New service successfully add ho gayi!"
      );

      setForm(emptyService);
      setEditingId(null);
      setImageFile(null);

      await loadServices();

    } catch (err) {
      setError(err.message || "Kuch problem aayi. Dobara try karein.");
    } finally {
      setSaving(false);
    }
  };

  // Delete service
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Kya aap sach mein ye service delete karna chahte hain?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/services/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Service delete nahi hui.");
      }

      if (editingId === id) {
        resetForm();
      }

      setMessage("Service successfully delete ho gayi!");

      await loadServices();

    } catch (err) {
      setError(err.message || "Service delete nahi ho payi.");
    }
  };

  // Common styles
  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "7px",
    fontWeight: 600,
  };

  const primaryButton = {
    padding: "11px 20px",
    border: "none",
    borderRadius: "6px",
    background: "#f44343",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  };

  if (loading) {
    return (
      <div style={{ padding: "24px" }}>
        Loading services...
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "24px",
        background: "#fff",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ marginBottom: "8px" }}>
        Services Management
      </h2>

      <p style={{ color: "#666", marginBottom: "24px" }}>
        Services add, edit, delete aur unki images manage karein.
      </p>

      {/* Success Message */}
      {message && (
        <div
          role="status"
          style={{
            padding: "12px",
            marginBottom: "16px",
            background: "#e8f7ec",
            color: "#176b2c",
            borderRadius: "6px",
          }}
        >
          {message}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          style={{
            padding: "12px",
            marginBottom: "16px",
            background: "#fdecec",
            color: "#a12626",
            borderRadius: "6px",
          }}
        >
          {error}
        </div>
      )}

      {/* Services Heading Management */}
      <div
        style={{
          padding: "20px",
          marginBottom: "30px",
          border: "1px solid #e2e2e2",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>
          Services Section Content
        </h3>

        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>
            Main Heading
          </label>

          <input
            type="text"
            value={sectionHeading}
            onChange={(e) => setSectionHeading(e.target.value)}
            maxLength={255}
            placeholder="Enter services main heading"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>
            Section Description
          </label>

          <textarea
            value={sectionDescription}
            onChange={(e) => setSectionDescription(e.target.value)}
            rows={4}
            placeholder="Enter services section description"
            style={{
              ...inputStyle,
              resize: "vertical",
            }}
          />
        </div>

        <button
          type="button"
          onClick={saveSectionHeading}
          disabled={savingHeading}
          style={{
            ...primaryButton,
            opacity: savingHeading ? 0.7 : 1,
          }}
        >
          {savingHeading
            ? "Saving..."
            : "Save Section Content"}
        </button>
      </div>

      {/* Add / Edit Service Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "20px",
          marginBottom: "30px",
          border: "1px solid #e2e2e2",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>
          {editingId ? "Edit Service" : "Add New Service"}
        </h3>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="service-title" style={labelStyle}>
            Service Title
          </label>

          <input
            id="service-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            maxLength={255}
            style={inputStyle}
            placeholder="Enter service title"
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="service-description" style={labelStyle}>
            Description
          </label>

          <textarea
            id="service-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            style={{
              ...inputStyle,
              resize: "vertical",
            }}
            placeholder="Enter service description"
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="service-image" style={labelStyle}>
            Upload Service Image
          </label>

          <input
            id="service-image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
            style={{
              display: "block",
              width: "100%",
            }}
          />

          <small style={{ color: "#666" }}>
            JPG, PNG, WEBP — maximum 5 MB.
          </small>

          {(imageFile || form.image) && (
            <img
              src={
                imageFile
                  ? URL.createObjectURL(imageFile)
                  : getImageUrl(form.image)
              }
              alt="Service preview"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
              style={{
                display: "block",
                width: "220px",
                maxWidth: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "8px",
                marginTop: "12px",
                border: "1px solid #ddd",
              }}
            />
          )}
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="service-link" style={labelStyle}>
            Service Link
          </label>

          <input
            id="service-link"
            name="link"
            value={form.link}
            onChange={handleChange}
            maxLength={300}
            style={inputStyle}
            placeholder="/booking"
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="service-button" style={labelStyle}>
            Button Text
          </label>

          <input
            id="service-button"
            name="button_text"
            value={form.button_text}
            onChange={handleChange}
            maxLength={100}
            style={inputStyle}
            placeholder="Book Now"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{
            ...primaryButton,
            opacity: saving ? 0.7 : 1,
          }}
        >
          {saving
            ? "Saving..."
            : editingId
              ? "Update Service"
              : "Add Service"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            style={{
              ...primaryButton,
              background: "#666",
              marginLeft: "10px",
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* Existing Services */}
      <h3 style={{ marginBottom: "18px" }}>
        Existing Services ({services.length})
      </h3>

      {services.length === 0 ? (
        <p>No services found. Upar se pehli service add karein.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                minWidth: 0,
              }}
            >
              {service.image && (
                <img
                  src={getImageUrl(service.image)}
                  alt={service.title}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  style={{
                    width: "100%",
                    height: "170px",
                    objectFit: "cover",
                  }}
                />
              )}

              <div style={{ padding: "16px" }}>
                <h4 style={{ marginTop: 0 }}>
                  {service.title}
                </h4>

                <p
                  style={{
                    color: "#666",
                    overflowWrap: "anywhere",
                  }}
                >
                  {service.description}
                </p>

                <p>
                  <strong>Link:</strong> {service.link}
                </p>

                <button
                  type="button"
                  onClick={() => handleEdit(service)}
                  style={{
                    ...primaryButton,
                    background: "#2675c9",
                    marginRight: "8px",
                    marginBottom: "8px",
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(service.id)}
                  style={{
                    ...primaryButton,
                    background: "#c62828",
                    marginBottom: "8px",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
