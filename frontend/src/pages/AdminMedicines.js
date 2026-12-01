import React, { useEffect, useState } from "react";
import api from "../services/api";

function AdminMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    genericName: "",
    manufacturer: "",
    dosageForm: "",
    strength: "",
    category: "",
    inStock: true,
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    try {
      setError("");

      const response = await api.get("/api/medicines");

      setMedicines(response.data);
    } catch (err) {
      console.error("Load medicines error:", err);

      setError("Failed to load medicines.");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const clearForm = () => {
    setForm({
      name: "",
      genericName: "",
      manufacturer: "",
      dosageForm: "",
      strength: "",
      category: "",
      inStock: true,
      description: "",
    });

    setEditingId(null);
  };

  const closeForm = () => {
    clearForm();
    setShowForm(false);
  };

  const handleAddClick = () => {
    clearForm();
    setError("");
    setMessage("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (editingId) {
        await api.put(
          `/api/medicines/${editingId}`,
          form
        );

        setMessage("Medicine updated successfully.");
      } else {
        await api.post(
          "/api/medicines",
          form
        );

        setMessage("Medicine added successfully.");
      }

      clearForm();
      setShowForm(false);

      await loadMedicines();

    } catch (err) {
      console.error("Save medicine error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to save medicine."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (medicine) => {
    setEditingId(medicine.id);

    setForm({
      name: medicine.name || "",
      genericName: medicine.genericName || "",
      manufacturer: medicine.manufacturer || "",
      dosageForm: medicine.dosageForm || "",
      strength: medicine.strength || "",
      category: medicine.category || "",
      inStock: medicine.inStock ?? true,
      description: medicine.description || "",
    });

    setError("");
    setMessage("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await api.delete(
        `/api/medicines/${id}`
      );

      console.log("Delete successful:", response);

      setMessage("Medicine deleted successfully.");

      setMedicines((currentMedicines) =>
        currentMedicines.filter(
          (medicine) => medicine.id !== id
        )
      );

    } catch (err) {
      console.error("DELETE ERROR:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        `Failed to delete medicine. Status: ${
          err.response?.status || "Unknown"
        }`
      );
    }
  };

  return (
    <div className="page-container">

      {/* ================= PAGE HEADER ================= */}

      <div className="page-header">

        <div>
          <h1>Manage Medicines</h1>

          <p>
            Add, update and delete medicines.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            className="add-button"
            onClick={handleAddClick}
          >
            + Add Medicine
          </button>
        )}

      </div>


      {/* ================= MESSAGES ================= */}

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}


      {/* ================= ADD / UPDATE FORM ================= */}

      {showForm && (
        <div className="form-card">

          <div className="form-card-header">

            <h2>
              {editingId
                ? "Update Medicine"
                : "Add New Medicine"}
            </h2>

            <button
              type="button"
              onClick={closeForm}
              className="close-form-button"
            >
              ×
            </button>

          </div>

          <form onSubmit={handleSubmit}>

            <div>
              <label>Medicine Name</label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>Generic Name</label>

              <input
                type="text"
                name="genericName"
                value={form.genericName}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>Manufacturer</label>

              <input
                type="text"
                name="manufacturer"
                value={form.manufacturer}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>Dosage Form</label>

              <input
                type="text"
                name="dosageForm"
                value={form.dosageForm}
                onChange={handleChange}
                placeholder="Tablet / Capsule / Syrup"
                required
              />
            </div>


            <div>
              <label>Strength</label>

              <input
                type="text"
                name="strength"
                value={form.strength}
                onChange={handleChange}
                placeholder="500 mg"
                required
              />
            </div>


            <div>
              <label>Category</label>

              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>Description</label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Medicine description"
              />
            </div>


            <div>
              <label>
                <input
                  type="checkbox"
                  name="inStock"
                  checked={form.inStock}
                  onChange={handleChange}
                />

                {" "}In Stock
              </label>
            </div>


            <div className="form-actions">

              <button
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Medicine"
                  : "Add Medicine"}
              </button>

              <button
                type="button"
                onClick={closeForm}
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}


      {/* ================= EXISTING MEDICINES ================= */}

      <div className="page-header">

        <h2>
          Existing Medicines
        </h2>

      </div>


      <div className="medicine-grid">

        {medicines.map((medicine) => (

          <div
            className="medicine-card"
            key={medicine.id}
          >

            <h2>
              {medicine.name}
            </h2>

            <p>
              <strong>Generic:</strong>{" "}
              {medicine.genericName || "N/A"}
            </p>

            <p>
              <strong>Manufacturer:</strong>{" "}
              {medicine.manufacturer || "N/A"}
            </p>

            <p>
              <strong>Dosage Form:</strong>{" "}
              {medicine.dosageForm || "N/A"}
            </p>

            <p>
              <strong>Strength:</strong>{" "}
              {medicine.strength || "N/A"}
            </p>

            <p>
              <strong>Category:</strong>{" "}
              {medicine.category || "N/A"}
            </p>

            <p>
              <strong>Stock:</strong>{" "}
              {medicine.inStock
                ? "In Stock"
                : "Out of Stock"}
            </p>

            <p>
              <strong>Description:</strong>{" "}
              {medicine.description || "N/A"}
            </p>


            <div className="favorite-card-actions">

              <button
                onClick={() =>
                  handleEdit(medicine)
                }
              >
                Edit
              </button>

              <button
                className="remove-favorite-button"
                onClick={() =>
                  handleDelete(medicine.id)
                }
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminMedicines;