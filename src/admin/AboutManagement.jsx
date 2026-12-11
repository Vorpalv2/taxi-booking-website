
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

export default function AboutManagement() {
  const [form, setForm] = useState({
    heading: "",
    description: "",
    image_path: "/images/about-us-image.jpg",
    button_text: "More About",
    button_link: "/about",
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = () => sessionStorage.getItem("adminToken");

  const getImageUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;

    // Uploaded images backend ke /uploads folder se serve hongi.
    if (path.startsWith("/uploads/")) {
      return `${API_URL}${path}`;
    }

    // Public frontend images, jaise /images/about-us-image.jpg.
    return path;
  };

  useEffect(() => {
    const loadAbout = async () => {
      try {
        const token = getToken();

        if (!token) {
          setError("Please log in to the Admin Panel again.");
          return;
        }

        const response = await fetch(`${API_URL}/api/admin/about`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "About details load nahi ho sake.");
        }

        if (data.about) {
          setForm((previous) => ({
            ...previous,
            ...data.about,
          }));
        }
      } catch (err) {
        setError(err.message || "Server se connect nahi ho paya.");
      } finally {
        setLoading(false);
      }
    };

    loadAbout();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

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

    setError("");
    setMessage("");
    setImageFile(file);
  };

  const handleSave = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      let imagePath = form.image_path;

      // Pehle selected image upload hogi.
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);

        const uploadResponse = await fetch(
          `${API_URL}/api/admin/banners/upload`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: uploadData,
          }
        );

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
          throw new Error(
            uploadResult.message || "Image upload nahi ho payi."
          );
        }

        imagePath = uploadResult.image_path;
      }

      // Ab About Us ki details save hongi.
      const response = await fetch(`${API_URL}/api/admin/about`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          heading: form.heading,
          description: form.description,
          image_path: imagePath,
          button_text: form.button_text,
          button_link: form.button_link,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "About details save nahi ho sake."
        );
      }

      setForm((previous) => ({
        ...previous,
        image_path: imagePath,
      }));

      setImageFile(null);
      setMessage("About Us details successfully save ho gayi!");
    } catch (err) {
      setError(err.message || "Kuch problem aayi. Dobara try karein.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="about-management">Loading About Us...</div>;
  }

  return (
    <div
      className="about-management"
      style={{
        maxWidth: "850px",
        margin: "0 auto",
        padding: "24px",
        background: "#fff",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ marginBottom: "8px" }}>About Us Management</h2>

      <p style={{ color: "#666", marginBottom: "24px" }}>
        Yahan se website ke About Us section ko update kar sakte hain.
      </p>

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

      <form onSubmit={handleSave}>
        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="about-heading"
            style={{ display: "block", marginBottom: "7px", fontWeight: 600 }}
          >
            Heading
          </label>

          <input
            id="about-heading"
            type="text"
            name="heading"
            value={form.heading}
            onChange={handleChange}
            required
            maxLength={300}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="about-description"
            style={{ display: "block", marginBottom: "7px", fontWeight: 600 }}
          >
            Description
          </label>

          <textarea
            id="about-description"
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            rows={5}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="about-image"
            style={{ display: "block", marginBottom: "7px", fontWeight: 600 }}
          >
            About Us Image
          </label>

          <input
            id="about-image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
            style={{ display: "block", width: "100%" }}
          />

          <small style={{ display: "block", marginTop: "6px", color: "#666" }}>
            JPG, PNG ya WEBP — maximum 5 MB.
          </small>

          {(imageFile || form.image_path) && (
            <img
              src={
                imageFile
                  ? URL.createObjectURL(imageFile)
                  : getImageUrl(form.image_path)
              }
              alt="About Us preview"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
              style={{
                display: "block",
                marginTop: "14px",
                width: "220px",
                maxWidth: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
            />
          )}
        </div>

        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="about-button-text"
            style={{ display: "block", marginBottom: "7px", fontWeight: 600 }}
          >
            Button Text
          </label>

          <input
            id="about-button-text"
            type="text"
            name="button_text"
            value={form.button_text}
            onChange={handleChange}
            maxLength={100}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label
            htmlFor="about-button-link"
            style={{ display: "block", marginBottom: "7px", fontWeight: 600 }}
          >
            Button Link
          </label>

          <input
            id="about-button-link"
            type="text"
            name="button_link"
            value={form.button_link}
            onChange={handleChange}
            maxLength={300}
            placeholder="/about"
            style={inputStyle}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{
            padding: "12px 24px",
            background: saving ? "#888" : "#f44343",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: saving ? "not-allowed" : "pointer",
            fontWeight: 600,
          }}
        >
          {saving ? "Saving..." : "Save About Us"}
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "11px 12px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "15px",
};
