
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:5001" : "");

const emptyTaxi = {
  name: "",
  category: "",
  description: "",
  image: "",
  link: "/booking",
  button_text: "Book This Taxi",
  one_way_price: "",
  round_trip_price: "",
  driver_charge: "",
  vehicle_type: "AC",
  seat_capacity: "",
};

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

export default function TaxisManagement() {
  const [taxis, setTaxis] = useState([]);
  const [form, setForm] = useState(emptyTaxi);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = () => sessionStorage.getItem("adminToken");

  const getImageUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    if (path.startsWith("/uploads/")) return `${API_URL}${path}`;
    return path;
  };

  const loadTaxis = async () => {
    setLoading(true);
    setError("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      const response = await fetch(`${API_URL}/api/admin/taxis`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Taxis load nahi hui.");
      }

      setTaxis(data.taxis || []);
    } catch (err) {
      setError(err.message || "Backend se connect nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTaxis();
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

  const resetForm = () => {
    setForm(emptyTaxi);
    setEditingId(null);
    setImageFile(null);
    setError("");
    setMessage("");

    const fileInput = document.getElementById("taxi-image");
    if (fileInput) fileInput.value = "";
  };

  const handleEdit = (taxi) => {
    setForm({
      name: taxi.name || "",
      category: taxi.category || "",
      description: taxi.description || "",
      image: taxi.image || "",
      link: taxi.link || "/booking",
      button_text: taxi.button_text || "Book This Taxi",
      one_way_price: taxi.one_way_price ?? "",
      round_trip_price: taxi.round_trip_price ?? "",
      driver_charge: taxi.driver_charge ?? "",
      vehicle_type: taxi.vehicle_type || "AC",
      seat_capacity: taxi.seat_capacity || "",
    });

    setEditingId(taxi.id);
    setImageFile(null);
    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
        one_way_price:
          form.one_way_price === "" ? 0 : Number(form.one_way_price),
        round_trip_price:
          form.round_trip_price === "" ? 0 : Number(form.round_trip_price),
        driver_charge:
          form.driver_charge === "" ? 0 : Number(form.driver_charge),
        seat_capacity: form.seat_capacity.trim(),
      };

      const url = editingId
        ? `${API_URL}/api/admin/taxis/${editingId}`
        : `${API_URL}/api/admin/taxis`;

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
        throw new Error(data.message || "Taxi save nahi hui.");
      }

      setMessage(
        editingId
          ? "Taxi successfully update ho gayi!"
          : "Taxi successfully add ho gayi!"
      );

      resetForm();
      await loadTaxis();
    } catch (err) {
      setError(err.message || "Kuch problem aayi.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Kya aap ye taxi delete karna chahte hain?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in to the Admin Panel again.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/taxis/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Taxi delete nahi hui.");
      }

      if (editingId === id) resetForm();

      setMessage("Taxi successfully delete ho gayi!");
      await loadTaxis();
    } catch (err) {
      setError(err.message || "Taxi delete nahi ho payi.");
    }
  };

  if (loading) {
    return <div style={{ padding: "24px" }}>Loading taxis...</div>;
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
      <h2>Our Taxis Management</h2>

      <p style={{ color: "#666", marginBottom: "24px" }}>
        Taxi ki details aur images yahan se manage karein.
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

      <form
        onSubmit={handleSubmit}
        style={{
          padding: "20px",
          marginBottom: "30px",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <h3>{editingId ? "Edit Taxi" : "Add New Taxi"}</h3>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="taxi-name" style={labelStyle}>
            Taxi Name
          </label>
          <input
            id="taxi-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={255}
            style={inputStyle}
            placeholder="Enter taxi name"
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="taxi-category" style={labelStyle}>
            Category
          </label>
          <input
            id="taxi-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            maxLength={150}
            style={inputStyle}
            placeholder="e.g. Airport Transfer"
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="taxi-description" style={labelStyle}>
            Description
          </label>
          <textarea
            id="taxi-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            style={{ ...inputStyle, resize: "vertical" }}
            placeholder="Enter taxi description"
          />
        </div>

        {/* Pricing Fields */}
        <h3>Taxi Pricing Details</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          <div>
            <label htmlFor="one-way-price" style={labelStyle}>
              One Way Price (₹/km)
            </label>
            <input
              id="one-way-price"
              type="number"
              name="one_way_price"
              value={form.one_way_price}
              onChange={handleChange}
              min="0"
              step="0.01"
              style={inputStyle}
              placeholder="e.g. 18"
            />
          </div>

          <div>
            <label htmlFor="round-trip-price" style={labelStyle}>
              Round Trip Price (₹/km)
            </label>
            <input
              id="round-trip-price"
              type="number"
              name="round_trip_price"
              value={form.round_trip_price}
              onChange={handleChange}
              min="0"
              step="0.01"
              style={inputStyle}
              placeholder="e.g. 15"
            />
          </div>

          <div>
            <label htmlFor="driver-charge" style={labelStyle}>
              Driver Charge (₹/day)
            </label>
            <input
              id="driver-charge"
              type="number"
              name="driver_charge"
              value={form.driver_charge}
              onChange={handleChange}
              min="0"
              step="0.01"
              style={inputStyle}
              placeholder="e.g. 300"
            />
          </div>

          <div>
            <label htmlFor="vehicle-type" style={labelStyle}>
              Vehicle Type
            </label>
            <select
              id="vehicle-type"
              name="vehicle_type"
              value={form.vehicle_type}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="AC">AC</option>
              <option value="Non AC">Non AC</option>
            </select>
          </div>
        </div>

        {/* Seat Capacity - Manual Input */}
        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="seat-capacity" style={labelStyle}>
            Seat Capacity
          </label>
          <input
            id="seat-capacity"
            type="text"
            name="seat_capacity"
            value={form.seat_capacity}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Example: 5+1"
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="taxi-image" style={labelStyle}>
            Taxi Image
          </label>
          <input
            id="taxi-image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
          />

          <small
            style={{
              display: "block",
              color: "#666",
              marginTop: "6px",
            }}
          >
            JPG, PNG ya WEBP — maximum 5 MB.
          </small>

          {(imageFile || form.image) && (
            <img
              src={
                imageFile
                  ? URL.createObjectURL(imageFile)
                  : getImageUrl(form.image)
              }
              alt="Taxi preview"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
              style={{
                display: "block",
                width: "220px",
                maxWidth: "100%",
                height: "140px",
                objectFit: "cover",
                marginTop: "12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
            />
          )}
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="taxi-link" style={labelStyle}>
            Booking Link
          </label>
          <input
            id="taxi-link"
            name="link"
            value={form.link}
            onChange={handleChange}
            maxLength={300}
            style={inputStyle}
            placeholder="/booking"
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="taxi-button" style={labelStyle}>
            Button Text
          </label>
          <input
            id="taxi-button"
            name="button_text"
            value={form.button_text}
            onChange={handleChange}
            maxLength={100}
            style={inputStyle}
            placeholder="Book This Taxi"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{
            padding: "12px 22px",
            border: "none",
            borderRadius: "6px",
            background: saving ? "#888" : "#f44343",
            color: "#fff",
            fontWeight: 600,
            cursor: saving ? "not-allowed" : "pointer",
          }}
        >
          {saving
            ? "Saving..."
            : editingId
              ? "Update Taxi"
              : "Add Taxi"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            style={{
              padding: "12px 22px",
              marginLeft: "10px",
              border: "none",
              borderRadius: "6px",
              background: "#666",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h3>Existing Taxis ({taxis.length})</h3>

      {taxis.length === 0 ? (
        <p>No taxis found. Upar se taxi add karein.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          {taxis.map((taxi) => (
            <article
              key={taxi.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                minWidth: 0,
              }}
            >
              {taxi.image && (
                <img
                  src={getImageUrl(taxi.image)}
                  alt={taxi.name}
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
                <h4>{taxi.name}</h4>
                <p style={{ color: "#666" }}>{taxi.category}</p>
                <p style={{ overflowWrap: "anywhere" }}>
                  {taxi.description}
                </p>

                <p>
                  <strong>One Way:</strong> ₹{taxi.one_way_price ?? 0}/km
                </p>
                <p>
                  <strong>Round Trip:</strong> ₹{taxi.round_trip_price ?? 0}/km
                </p>
                <p>
                  <strong>Driver Charge:</strong> ₹{taxi.driver_charge ?? 0}/day
                </p>
                <p>
                  <strong>Vehicle:</strong> {taxi.vehicle_type || "AC"}
                </p>
                <p>
                  <strong>Seat Capacity:</strong>{" "}
                  {taxi.seat_capacity || "Not added"}
                </p>

                <button
                  type="button"
                  onClick={() => handleEdit(taxi)}
                  style={{
                    padding: "9px 15px",
                    marginRight: "8px",
                    marginBottom: "8px",
                    border: "none",
                    borderRadius: "5px",
                    background: "#2675c9",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(taxi.id)}
                  style={{
                    padding: "9px 15px",
                    marginBottom: "8px",
                    border: "none",
                    borderRadius: "5px",
                    background: "#c62828",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
