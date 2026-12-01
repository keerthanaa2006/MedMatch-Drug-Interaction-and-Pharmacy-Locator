import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import api from "../services/api";
import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons in React
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function PharmacyLocator() {
  const location = useLocation();

  const [pharmacies, setPharmacies] = useState([]);
  const [keyword, setKeyword] = useState(
    location.state?.medicineName || ""
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const defaultPosition = [11.0168, 76.9558];

  useEffect(() => {
    loadPharmacies();
  }, []);

  const loadPharmacies = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/pharmacies");
      setPharmacies(response.data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load pharmacies."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!keyword.trim()) {
      loadPharmacies();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.get(
        `/api/pharmacies/search/${encodeURIComponent(
          keyword.trim()
        )}`
      );

      setPharmacies(response.data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Pharmacy search failed."
      );

      setPharmacies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pharmacy-page">
      <div className="pharmacy-header">
        <h1>Pharmacy Locator</h1>
        <p>
          Find pharmacies and view their locations on the map.
        </p>
      </div>

      <form
        className="pharmacy-search"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search pharmacy..."
          value={keyword}
          onChange={(event) =>
            setKeyword(event.target.value)
          }
        />

        <button type="submit">
          Search
        </button>

        <button
          type="button"
          onClick={() => {
            setKeyword("");
            loadPharmacies();
          }}
        >
          Show All
        </button>
      </form>

      {loading && (
        <p className="loading-message">
          Loading pharmacies...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {!loading && !error && pharmacies.length === 0 && (
        <p className="empty-message">
          No pharmacies found.
        </p>
      )}

      <div className="pharmacy-content">
        <div className="pharmacy-list">
          <h2>
            Pharmacies ({pharmacies.length})
          </h2>

          {pharmacies.map((pharmacy) => (
            <div
              className="pharmacy-card"
              key={pharmacy.id}
            >
              <h3>
                {pharmacy.pharmacyName}
              </h3>

              <p>
                <strong>Address:</strong>{" "}
                {pharmacy.address}
              </p>

              <p>
                <strong>City:</strong>{" "}
                {pharmacy.city}
              </p>

              <p>
                <strong>State:</strong>{" "}
                {pharmacy.state}
              </p>

              <p>
                <strong>Pincode:</strong>{" "}
                {pharmacy.pincode}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {pharmacy.phoneNumber}
              </p>
            </div>
          ))}
        </div>

        <div className="pharmacy-map">
          <MapContainer
            center={defaultPosition}
            zoom={12}
            style={{
              height: "600px",
              width: "100%",
            }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {pharmacies.map((pharmacy) => {
              const latitude = Number(pharmacy.latitude);
              const longitude = Number(pharmacy.longitude);

              if (
                Number.isNaN(latitude) ||
                Number.isNaN(longitude)
              ) {
                return null;
              }

              return (
                <Marker
                  key={pharmacy.id}
                  position={[latitude, longitude]}
                >
                  <Popup>
                    <strong>
                      {pharmacy.pharmacyName}
                    </strong>

                    <br />

                    {pharmacy.address}

                    <br />

                    {pharmacy.city}

                    <br />

                    Phone: {pharmacy.phoneNumber}
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default PharmacyLocator;