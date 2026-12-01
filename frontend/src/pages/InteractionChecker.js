import React, { useState } from "react";
import api from "../services/api";

function InteractionChecker() {
  const [medicine1, setMedicine1] = useState("");
  const [medicine2, setMedicine2] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const checkInteraction = async (e) => {
    e.preventDefault();

    const first = medicine1.trim();
    const second = medicine2.trim();

    if (!first || !second) {
      setError("Please enter both medicine names.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await api.get("/api/interactions/check", {
        params: {
          medicineA: first,
          medicineB: second,
        },
      });

      if (typeof response.data === "string") {
        setError(response.data);
      } else {
        setResult(response.data);
      }

    } catch (err) {
      console.error("Interaction check error:", err);

      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === "string"
          ? err.response.data
          : "Unable to check medicine interaction.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>Medicine Interaction Checker</h1>

        <p>
          Enter two medicines to check whether they
          may interact with each other.
        </p>
      </div>

      <form onSubmit={checkInteraction}>

        <div>
          <label>Medicine 1</label>

          <input
            type="text"
            value={medicine1}
            onChange={(e) => setMedicine1(e.target.value)}
            placeholder="Enter first medicine"
            required
          />
        </div>

        <div>
          <label>Medicine 2</label>

          <input
            type="text"
            value={medicine2}
            onChange={(e) => setMedicine2(e.target.value)}
            placeholder="Enter second medicine"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Check Interaction"}
        </button>

      </form>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="result-card">

          <h2>Interaction Result</h2>

          <p>
            <strong>Medicine 1:</strong>{" "}
            {result.medicineA}
          </p>

          <p>
            <strong>Medicine 2:</strong>{" "}
            {result.medicineB}
          </p>

          <p>
            <strong>Severity:</strong>{" "}
            {result.severity}
          </p>

          <p>
            <strong>Description:</strong>{" "}
            {result.description}
          </p>

        </div>
      )}

    </div>
  );
}

export default InteractionChecker;