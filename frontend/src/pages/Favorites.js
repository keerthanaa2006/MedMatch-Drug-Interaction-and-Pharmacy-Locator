import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Favorites() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/favorites");

      setFavorites(response.data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load your favorite medicines."
      );
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (favoriteId) => {
    try {
      await api.delete(`/api/favorites/${favoriteId}`);

      setFavorites((currentFavorites) =>
        currentFavorites.filter(
          (favorite) => favorite.id !== favoriteId
        )
      );
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to remove favorite."
      );
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <p className="loading-message">
          Loading favorites...
        </p>
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>My Favorite Medicines</h1>

        <p>
          Medicines you have saved for quick access.
        </p>
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {favorites.length === 0 && !error && (
        <div className="empty-favorites">
          <h2>No Favorite Medicines</h2>

          <p>
            You haven't added any medicines to your
            favorites yet.
          </p>

          <button
            onClick={() => navigate("/medicines")}
          >
            Search Medicines
          </button>
        </div>
      )}

      <div className="medicine-grid">

        {favorites.map((favorite) => (

          <div
            className="medicine-card"
            key={favorite.id}
          >

            <h2>
              {favorite.medicineName || "Medicine"}
            </h2>

            <p>
              <strong>Medicine ID:</strong>{" "}
              {favorite.medicineId || "N/A"}
            </p>

            <p>
              <strong>Saved by:</strong>{" "}
              {favorite.username || "N/A"}
            </p>

            <div className="favorite-card-actions">

              {favorite.medicineId && (
                <button
                  onClick={() =>
                    navigate(
                      `/medicines/${favorite.medicineId}`
                    )
                  }
                >
                  View Details
                </button>
              )}

              <button
                className="remove-favorite-button"
                onClick={() =>
                  removeFavorite(favorite.id)
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Favorites;