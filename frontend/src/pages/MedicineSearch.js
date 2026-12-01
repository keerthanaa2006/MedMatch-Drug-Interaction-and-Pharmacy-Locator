import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function MedicineSearch() {
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/medicines");
      setMedicines(response.data);
    } catch (err) {
      console.error("Load medicines error:", err);
      setError("Failed to load medicines.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    const searchText = keyword.trim();

    if (!searchText) {
      loadMedicines();
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Search endpoint
      const response = await api.get(
        `/api/medicines/search/${encodeURIComponent(searchText)}`
      );

      setMedicines(response.data);
    } catch (err) {
      console.error("Medicine search error:", err);

      /*
       * Some backend versions use a query parameter
       * instead of /search/{keyword}.
       * Try that format if the first request fails.
       */
      try {
        const response = await api.get("/api/medicines/search", {
          params: {
            keyword: searchText,
          },
        });

        setMedicines(response.data);
      } catch (secondError) {
        console.error("Second search attempt failed:", secondError);
        setError("Medicine search failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>Search Medicines</h1>
        <p>Find medicines and view their details.</p>
      </div>

      <div className="search-container">

        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Enter medicine name"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch}>
          Search
        </button>

      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {loading ? (
        <p className="loading-message">
          Loading medicines...
        </p>
      ) : medicines.length === 0 ? (
        <p className="empty-message">
          No medicines found.
        </p>
      ) : (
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
  <strong>Form:</strong>{" "}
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
  <strong>Status:</strong>{" "}
  {medicine.inStock ? "In Stock" : "Out of Stock"}
</p>

              <button
                onClick={() =>
                  navigate(`/medicines/${medicine.id}`)
                }
              >
                View Details
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MedicineSearch;