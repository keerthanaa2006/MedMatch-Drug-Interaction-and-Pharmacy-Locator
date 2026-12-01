import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

function MedicineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [medicine, setMedicine] = useState(null);

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  const [error, setError] = useState("");
  const [favoriteError, setFavoriteError] = useState("");

  useEffect(() => {
    loadMedicine();
    loadFavoriteStatus();
  }, [id]);

  const loadMedicine = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/api/medicines/${id}`);
      setMedicine(response.data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load medicine details."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadFavoriteStatus = async () => {
    try {
      const response = await api.get("/api/favorites");

      const favorites = response.data;

      const favorite = favorites.find(
        (item) =>
          String(item.medicine?.id) === String(id) ||
          String(item.medicineId) === String(id)
      );

      if (favorite) {
        setIsFavorite(true);
        setFavoriteId(favorite.id);
      } else {
        setIsFavorite(false);
        setFavoriteId(null);
      }
    } catch (err) {
      console.error("Unable to load favorites:", err);
    }
  };

  const handleFavorite = async () => {
    setFavoriteLoading(true);
    setFavoriteError("");

    try {
      if (isFavorite) {
        await api.delete(`/api/favorites/${favoriteId}`);

        setIsFavorite(false);
        setFavoriteId(null);
      } else {
        const response = await api.post(`/api/favorites/${id}`);

        setIsFavorite(true);

        if (response.data?.id) {
          setFavoriteId(response.data.id);
        } else {
          await loadFavoriteStatus();
        }
      }
    } catch (err) {
      console.error(err);

      setFavoriteError(
        err.response?.data?.message ||
          "Unable to update favorite."
      );
    } finally {
      setFavoriteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="simple-page">
        <div className="simple-message">
          Loading medicine details...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="simple-page">
        <div className="simple-message error-box">
          <p>{error}</p>

          <button
            className="simple-secondary-btn"
            onClick={() => navigate("/medicines")}
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  if (!medicine) {
    return (
      <div className="simple-page">
        <div className="simple-message">
          <p>Medicine not found.</p>

          <button
            className="simple-secondary-btn"
            onClick={() => navigate("/medicines")}
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="simple-page">

      <div className="simple-medicine-card">

        {/* Header */}
        <div className="simple-medicine-header">

          <div>
            <h1>{medicine.name}</h1>

            <p className="simple-generic">
              {medicine.genericName ||
                "Generic name unavailable"}
            </p>
          </div>

          <span
            className={
              medicine.inStock
                ? "simple-stock in"
                : "simple-stock out"
            }
          >
            {medicine.inStock
              ? "● In Stock"
              : "● Out of Stock"}
          </span>

        </div>

        {/* Medicine information */}
        <div className="simple-medicine-info">

          <div>
            <span>Manufacturer</span>
            <strong>
              {medicine.manufacturer || "N/A"}
            </strong>
          </div>

          <div>
            <span>Dosage Form</span>
            <strong>
              {medicine.dosageForm || "N/A"}
            </strong>
          </div>

          <div>
            <span>Strength</span>
            <strong>
              {medicine.strength || "N/A"}
            </strong>
          </div>

          <div>
            <span>Category</span>
            <strong>
              {medicine.category || "N/A"}
            </strong>
          </div>

        </div>

        {/* Description */}
        <div className="simple-description">

          <h2>Description</h2>

          <p>
            {medicine.description ||
              "No description available."}
          </p>

        </div>

        {/* Error */}
        {favoriteError && (
          <div className="simple-favorite-error">
            {favoriteError}
          </div>
        )}

        {/* Buttons */}
        <div className="simple-actions">

          <button
            onClick={handleFavorite}
            disabled={
              favoriteLoading ||
              (isFavorite && !favoriteId)
            }
            className={
              isFavorite
                ? "simple-primary-btn favorite-active"
                : "simple-primary-btn"
            }
          >
            {favoriteLoading
              ? "Updating..."
              : isFavorite
              ? "♥ Remove from Favorites"
              : "♡ Add to Favorites"}
          </button>

          <button
            className="simple-secondary-btn"
            onClick={() =>
              navigate("/pharmacies", {
                state: {
                  medicineName: medicine.name,
                },
              })
            }
          >
            Find Nearby Pharmacies
          </button>

          <button
            className="simple-secondary-btn"
            onClick={() => navigate("/medicines")}
          >
            Back to Search
          </button>

        </div>

      </div>

    </div>
  );
}

export default MedicineDetails;