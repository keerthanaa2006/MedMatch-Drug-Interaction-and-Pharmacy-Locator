import React, { useEffect, useState } from "react";
import api from "../services/api";

function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);

  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [status, setStatus] = useState("ACTIVE");

  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadPrescriptions();
  }, []);

  const loadPrescriptions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/prescriptions");

      setPrescriptions(response.data);
    } catch (err) {
      console.error("Prescription loading error:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to load prescriptions."
      );
    } finally {
      setLoading(false);
    }
  };

  const addPrescription = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const request = {
        medicineName: medicineName,
        dosage: dosage,
        status: status,
      };

      const response = await api.post(
        "/api/prescriptions",
        request
      );

      setPrescriptions((current) => [
        ...current,
        response.data,
      ]);

      setMedicineName("");
      setDosage("");
      setStatus("ACTIVE");

      setShowForm(false);

      setSuccess(
        "Prescription added successfully."
      );
    } catch (err) {
      console.error("Add prescription error:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to add prescription."
      );
    } finally {
      setSaving(false);
    }
  };

  const deletePrescription = async (id) => {
    try {
      setError("");
      setSuccess("");

      await api.delete(
        `/api/prescriptions/${id}`
      );

      setPrescriptions((current) =>
        current.filter(
          (prescription) =>
            prescription.id !== id
        )
      );

      setSuccess(
        "Prescription deleted successfully."
      );
    } catch (err) {
      console.error(
        "Delete prescription error:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to delete prescription."
      );
    }
  };

  if (loading) {
    return (
      <div className="simple-page">
        <div className="simple-message">
          Loading prescriptions...
        </div>
      </div>
    );
  }

  return (
    <div className="simple-page">

      {/* Header */}
      <div className="simple-prescription-header">

        <div>
          <h1>My Prescriptions</h1>

          <p>
            Manage your prescribed medicines
          </p>
        </div>

        <button
          className="simple-primary-btn"
          type="button"
          onClick={() => {
            setShowForm(!showForm);
            setError("");
            setSuccess("");
          }}
        >
          {showForm
            ? "Cancel"
            : "+ Add Prescription"}
        </button>

      </div>

      {/* Messages */}
      {success && (
        <div className="simple-success-box">
          ✓ {success}
        </div>
      )}

      {error && (
        <div className="simple-favorite-error">
          {error}
        </div>
      )}

      {/* Add prescription form */}
      {showForm && (
        <div className="simple-prescription-form">

          <h2>Add Prescription</h2>

          <form onSubmit={addPrescription}>

            <div className="simple-form-group">

              <label>
                Medicine Name
              </label>

              <input
                type="text"
                value={medicineName}
                onChange={(e) =>
                  setMedicineName(
                    e.target.value
                  )
                }
                placeholder="Enter medicine name"
                required
              />

            </div>

            <div className="simple-form-group">

              <label>
                Dosage
              </label>

              <input
                type="text"
                value={dosage}
                onChange={(e) =>
                  setDosage(e.target.value)
                }
                placeholder="Example: 500 mg twice daily"
                required
              />

            </div>

            <div className="simple-form-group">

              <label>
                Status
              </label>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
              >
                <option value="ACTIVE">
                  ACTIVE
                </option>

                <option value="COMPLETED">
                  COMPLETED
                </option>

                <option value="CANCELLED">
                  CANCELLED
                </option>
              </select>

            </div>

            <button
              type="submit"
              className="simple-primary-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : "Save Prescription"}
            </button>

          </form>

        </div>
      )}

      {/* Prescription list */}
      {prescriptions.length === 0 ? (

        <div className="simple-empty-card">

          <div className="empty-icon">
            📋
          </div>

          <h2>No prescriptions yet</h2>

          <p>
            Add your first prescription to
            keep track of your medicines.
          </p>

          {!showForm && (
            <button
              className="simple-secondary-btn"
              onClick={() =>
                setShowForm(true)
              }
            >
              + Add Prescription
            </button>
          )}

        </div>

      ) : (

        <div className="simple-prescription-grid">

          {prescriptions.map(
            (prescription) => (

              <div
                className="simple-prescription-card"
                key={prescription.id}
              >

                <div className="prescription-card-top">

                  <div>
                    <span className="medicine-label">
                      MEDICINE
                    </span>

                    <h2>
                      {prescription.medicineName}
                    </h2>
                  </div>

                  <span
                    className={`prescription-status ${String(
                      prescription.status
                    ).toLowerCase()}`}
                  >
                    {prescription.status}
                  </span>

                </div>

                <div className="prescription-details">

                  <div>
                    <span>Dosage</span>

                    <strong>
                      {prescription.dosage}
                    </strong>
                  </div>

                  <div>
                    <span>Date Issued</span>

                    <strong>
                      {prescription.dateIssued}
                    </strong>
                  </div>

                </div>

                <button
                  type="button"
                  className="simple-delete-btn"
                  onClick={() =>
                    deletePrescription(
                      prescription.id
                    )
                  }
                >
                  Delete
                </button>

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
}

export default Prescriptions;