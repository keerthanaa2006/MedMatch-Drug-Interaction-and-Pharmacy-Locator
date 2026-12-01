import React, { useEffect, useState } from "react";
import api from "../services/api";

function AdminPharmacies() {
  const [pharmacies, setPharmacies] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    pharmacyName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phoneNumber: "",
    latitude: "",
    longitude: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadPharmacies();
  }, []);

  const loadPharmacies = async () => {
    try {
      setError("");

      const response = await api.get("/api/pharmacies");

      setPharmacies(response.data);

    } catch (err) {
      console.error("Load pharmacies error:", err);

      setError("Failed to load pharmacies.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const clearForm = () => {
    setForm({
      pharmacyName: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      phoneNumber: "",
      latitude: "",
      longitude: "",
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

      const pharmacyData = {
        pharmacyName: form.pharmacyName,
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        phoneNumber: form.phoneNumber,
        latitude: form.latitude
          ? Number(form.latitude)
          : null,
        longitude: form.longitude
          ? Number(form.longitude)
          : null,
      };

      if (editingId) {

        await api.put(
          `/api/pharmacies/${editingId}`,
          pharmacyData
        );

        setMessage(
          "Pharmacy updated successfully."
        );

      } else {

        await api.post(
          "/api/pharmacies",
          pharmacyData
        );

        setMessage(
          "Pharmacy added successfully."
        );
      }

      clearForm();
      setShowForm(false);

      await loadPharmacies();

    } catch (err) {

      console.error(
        "Save pharmacy error:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Failed to save pharmacy."
      );

    } finally {

      setLoading(false);

    }
  };

  const handleEdit = (pharmacy) => {

    setEditingId(pharmacy.id);

    setForm({
      pharmacyName:
        pharmacy.pharmacyName || "",

      address:
        pharmacy.address || "",

      city:
        pharmacy.city || "",

      state:
        pharmacy.state || "",

      pincode:
        pharmacy.pincode || "",

      phoneNumber:
        pharmacy.phoneNumber || "",

      latitude:
        pharmacy.latitude !== null &&
        pharmacy.latitude !== undefined
          ? pharmacy.latitude
          : "",

      longitude:
        pharmacy.longitude !== null &&
        pharmacy.longitude !== undefined
          ? pharmacy.longitude
          : "",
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
      "Are you sure you want to delete this pharmacy?"
    );

    if (!confirmed) {
      return;
    }

    try {

      setError("");
      setMessage("");

      await api.delete(
        `/api/pharmacies/${id}`
      );

      setMessage(
        "Pharmacy deleted successfully."
      );

      setPharmacies(
        (currentPharmacies) =>
          currentPharmacies.filter(
            (pharmacy) =>
              pharmacy.id !== id
          )
      );

    } catch (err) {

      console.error(
        "Delete pharmacy error:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Failed to delete pharmacy."
      );
    }
  };

  return (
    <div className="page-container">

      {/* ================= PAGE HEADER ================= */}

      <div className="page-header">

        <div>

          <h1>
            Manage Pharmacies
          </h1>

          <p>
            Add, update and delete pharmacy information.
          </p>

        </div>

        {!showForm && (
          <button
            type="button"
            className="add-button"
            onClick={handleAddClick}
          >
            + Add Pharmacy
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
                ? "Update Pharmacy"
                : "Add New Pharmacy"}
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
              <label>
                Pharmacy Name
              </label>

              <input
                type="text"
                name="pharmacyName"
                value={form.pharmacyName}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>
                Address
              </label>

              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>
                City
              </label>

              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>
                State
              </label>

              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>
                Pincode
              </label>

              <input
                type="text"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>
                Phone
              </label>

              <input
                type="text"
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>


            <div>
              <label>
                Latitude
              </label>

              <input
                type="number"
                step="any"
                name="latitude"
                value={form.latitude}
                onChange={handleChange}
              />
            </div>


            <div>
              <label>
                Longitude
              </label>

              <input
                type="number"
                step="any"
                name="longitude"
                value={form.longitude}
                onChange={handleChange}
              />
            </div>


            <div className="form-actions">

              <button
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Pharmacy"
                  : "Add Pharmacy"}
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


      {/* ================= EXISTING PHARMACIES ================= */}

      <div className="page-header">

        <h2>
          Existing Pharmacies
        </h2>

      </div>


      <div className="medicine-grid">

        {pharmacies.map((pharmacy) => (

          <div
            className="medicine-card"
            key={pharmacy.id}
          >

            <h2>
              {pharmacy.pharmacyName || "N/A"}
            </h2>

            <p>
              <strong>Address:</strong>{" "}
              {pharmacy.address || "N/A"}
            </p>

            <p>
              <strong>City:</strong>{" "}
              {pharmacy.city || "N/A"}
            </p>

            <p>
              <strong>State:</strong>{" "}
              {pharmacy.state || "N/A"}
            </p>

            <p>
              <strong>Pincode:</strong>{" "}
              {pharmacy.pincode || "N/A"}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {pharmacy.phoneNumber || "N/A"}
            </p>


            <div className="favorite-card-actions">

              <button
                onClick={() =>
                  handleEdit(pharmacy)
                }
              >
                Edit
              </button>

              <button
                className="remove-favorite-button"
                onClick={() =>
                  handleDelete(pharmacy.id)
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

export default AdminPharmacies;