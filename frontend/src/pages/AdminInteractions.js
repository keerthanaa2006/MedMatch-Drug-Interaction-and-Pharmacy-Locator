import React, { useEffect, useState } from "react";
import api from "../services/api";

function AdminInteractions() {
  const [interactions, setInteractions] = useState([]);

  const [medicineA, setMedicineA] = useState("");
  const [medicineB, setMedicineB] = useState("");
  const [severity, setSeverity] = useState("LOW");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadInteractions();
  }, []);

  const loadInteractions = async () => {
    try {

      setLoading(true);
      setError("");

      const response = await api.get(
        "/api/interactions"
      );

      setInteractions(response.data);

    } catch (err) {

      console.error(
        "Interaction loading error:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Unable to load interaction data."
      );

    } finally {

      setLoading(false);

    }
  };

  const clearForm = () => {

    setMedicineA("");
    setMedicineB("");
    setSeverity("LOW");
    setDescription("");
    setEditingId(null);

  };

  const closeForm = () => {

    clearForm();
    setShowForm(false);

  };

  const handleAddClick = () => {

    clearForm();
    setError("");
    setSuccess("");
    setShowForm(true);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !medicineA.trim() ||
      !medicineB.trim() ||
      !description.trim()
    ) {

      setError(
        "Please fill in all fields."
      );

      return;
    }

    try {

      setSaving(true);
      setError("");
      setSuccess("");

      const data = {
        medicineA: medicineA.trim(),
        medicineB: medicineB.trim(),
        severity,
        description: description.trim(),
      };


      if (editingId) {

        const response = await api.put(
          `/api/interactions/${editingId}`,
          data
        );

        setInteractions(
          (current) =>
            current.map(
              (interaction) =>
                interaction.id === editingId
                  ? response.data
                  : interaction
            )
        );

        setSuccess(
          "Interaction updated successfully."
        );

      } else {

        const response = await api.post(
          "/api/interactions",
          data
        );

        setInteractions(
          (current) => [
            ...current,
            response.data,
          ]
        );

        setSuccess(
          "Interaction added successfully."
        );
      }

      clearForm();
      setShowForm(false);

    } catch (err) {

      console.error(
        "Interaction save error:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Unable to save interaction."
      );

    } finally {

      setSaving(false);

    }
  };

  const editInteraction = (interaction) => {

    setMedicineA(
      interaction.medicineA || ""
    );

    setMedicineB(
      interaction.medicineB || ""
    );

    setSeverity(
      interaction.severity || "LOW"
    );

    setDescription(
      interaction.description || ""
    );

    setEditingId(
      interaction.id
    );

    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteInteraction = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this interaction?"
    );

    if (!confirmed) {
      return;
    }

    try {

      setError("");
      setSuccess("");

      await api.delete(
        `/api/interactions/${id}`
      );

      setInteractions(
        (current) =>
          current.filter(
            (interaction) =>
              interaction.id !== id
          )
      );

      if (editingId === id) {
        closeForm();
      }

      setSuccess(
        "Interaction deleted successfully."
      );

    } catch (err) {

      console.error(
        "Interaction delete error:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Unable to delete interaction."
      );
    }
  };

  return (
    <div className="page-container">

      {/* ================= PAGE HEADER ================= */}

      <div className="page-header">

        <div>

          <h1>
            Manage Interactions
          </h1>

          <p>
            Add, update and delete medicine interaction information.
          </p>

        </div>

        {!showForm && (
          <button
            type="button"
            className="add-button"
            onClick={handleAddClick}
          >
            + Add Interaction
          </button>
        )}

      </div>


      {/* ================= MESSAGES ================= */}

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="success-message">
          <p>{success}</p>
        </div>
      )}


      {/* ================= ADD / EDIT FORM ================= */}

      {showForm && (
        <div className="feature-card">

          <div className="form-card-header">

            <h2>
              {editingId
                ? "Edit Interaction"
                : "Add Interaction"}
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
                Medicine A
              </label>

              <input
                type="text"
                value={medicineA}
                onChange={(e) =>
                  setMedicineA(
                    e.target.value
                  )
                }
                placeholder="Enter first medicine"
                required
              />
            </div>


            <div>
              <label>
                Medicine B
              </label>

              <input
                type="text"
                value={medicineB}
                onChange={(e) =>
                  setMedicineB(
                    e.target.value
                  )
                }
                placeholder="Enter second medicine"
                required
              />
            </div>


            <div>
              <label>
                Severity
              </label>

              <select
                value={severity}
                onChange={(e) =>
                  setSeverity(
                    e.target.value
                  )
                }
              >
                <option value="LOW">
                  Low
                </option>

                <option value="MODERATE">
                  Moderate
                </option>

                <option value="HIGH">
                  High
                </option>

                <option value="SEVERE">
                  Severe
                </option>
              </select>
            </div>


            <div>
              <label>
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                placeholder="Enter interaction description"
                rows="4"
                required
              />
            </div>


            <div className="form-actions">

              <button
                type="submit"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Interaction"
                  : "Add Interaction"}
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


      {/* ================= EXISTING INTERACTIONS ================= */}

      <div className="feature-card">

        <h2>
          Existing Interactions
        </h2>


        {loading ? (

          <p>
            Loading interactions...
          </p>

        ) : interactions.length === 0 ? (

          <p>
            No interaction data found.
          </p>

        ) : (

          <div>

            {interactions.map(
              (interaction) => (

                <div
                  key={interaction.id}
                  className="feature-card"
                  style={{
                    marginBottom: "15px",
                  }}
                >

                  <h3>
                    {interaction.medicineA}
                    {" + "}
                    {interaction.medicineB}
                  </h3>


                  <p>
                    <strong>
                      Severity:
                    </strong>{" "}
                    {interaction.severity}
                  </p>


                  <p>
                    <strong>
                      Description:
                    </strong>{" "}
                    {interaction.description}
                  </p>


                  <div className="interaction-actions">

  <button
    type="button"
    className="edit-button"
    onClick={() =>
      editInteraction(interaction)
    }
  >
    Edit
  </button>

  <button
    type="button"
    className="delete-button"
    onClick={() =>
      deleteInteraction(interaction.id)
    }
  >
    Delete
  </button>

</div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminInteractions;