import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    medicines: 0,
    pharmacies: 0,
    interactions: 0,
    prescriptions: 0,
    favorites: 0,
  });

  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoadingStats(true);

      const [
        medicinesResponse,
        pharmaciesResponse,
        interactionsResponse,
        prescriptionsResponse,
        favoritesResponse,
      ] = await Promise.all([
        api.get("/api/medicines"),
        api.get("/api/pharmacies"),
        api.get("/api/interactions"),
        api.get("/api/prescriptions"),
        api.get("/api/favorites"),
      ]);

      setStats({
        medicines: Array.isArray(medicinesResponse.data)
          ? medicinesResponse.data.length
          : 0,

        pharmacies: Array.isArray(pharmaciesResponse.data)
          ? pharmaciesResponse.data.length
          : 0,

        interactions: Array.isArray(interactionsResponse.data)
          ? interactionsResponse.data.length
          : 0,

        prescriptions: Array.isArray(prescriptionsResponse.data)
          ? prescriptionsResponse.data.length
          : 0,

        favorites: Array.isArray(favoritesResponse.data)
          ? favoritesResponse.data.length
          : 0,
      });

    } catch (error) {
      console.error(
        "Unable to load dashboard statistics:",
        error
      );
    } finally {
      setLoadingStats(false);
    }
  };

  return (
    <div className="user-dashboard">

      {/* =====================================
          HEADER
          ===================================== */}

      <div className="user-dashboard-header">

        <div>

          <span className="user-dashboard-label">
            MEDMATCH
          </span>

          <h1>Welcome to MedMatch</h1>

          <p>
            Manage your medicines, prescriptions and
            pharmacy information in one place.
          </p>

        </div>

        <div className="user-status">

          <span className="user-status-dot"></span>

          <div>
            <small>ACCOUNT</small>
            <strong>Active</strong>
          </div>

        </div>

      </div>


      {/* =====================================
          STATISTICS
          ===================================== */}

      <div className="user-stat-grid">

        <div className="user-stat-card">

          <div className="user-stat-icon">
            💊
          </div>

          <div>
            <span>Total Medicines</span>

            <strong>
              {loadingStats ? "..." : stats.medicines}
            </strong>
          </div>

        </div>


        <div className="user-stat-card">

          <div className="user-stat-icon">
            🏥
          </div>

          <div>
            <span>Pharmacies</span>

            <strong>
              {loadingStats ? "..." : stats.pharmacies}
            </strong>
          </div>

        </div>


        <div className="user-stat-card">

          <div className="user-stat-icon">
            ⚕
          </div>

          <div>
            <span>Interactions</span>

            <strong>
              {loadingStats ? "..." : stats.interactions}
            </strong>
          </div>

        </div>


        <div className="user-stat-card">

          <div className="user-stat-icon">
            📋
          </div>

          <div>
            <span>My Prescriptions</span>

            <strong>
              {loadingStats ? "..." : stats.prescriptions}
            </strong>
          </div>

        </div>


        <div className="user-stat-card favorite-stat">

          <div className="user-stat-icon">
            ♥
          </div>

          <div>
            <span>My Favorites</span>

            <strong>
              {loadingStats ? "..." : stats.favorites}
            </strong>
          </div>

        </div>

      </div>


      {/* =====================================
          MAIN CONTENT
          ===================================== */}

      <div className="user-dashboard-main">


        {/* QUICK ACCESS */}

        <div className="user-panel">

          <div className="user-panel-heading">

            <div>
              <h2>Quick Access</h2>

              <p>
                Frequently used MedMatch features
              </p>
            </div>

          </div>


          <div className="user-quick-grid">

            <Link
              to="/medicines"
              className="user-quick-card"
            >

              <div className="user-quick-icon">
                💊
              </div>

              <div>
                <strong>Search Medicines</strong>

                <span>
                  Find medicine information
                </span>
              </div>

              <b>→</b>

            </Link>


            <Link
              to="/pharmacies"
              className="user-quick-card"
            >

              <div className="user-quick-icon">
                🏥
              </div>

              <div>
                <strong>Find Pharmacies</strong>

                <span>
                  Locate nearby pharmacies
                </span>
              </div>

              <b>→</b>

            </Link>


            <Link
              to="/interactions"
              className="user-quick-card"
            >

              <div className="user-quick-icon">
                ⚕
              </div>

              <div>
                <strong>Check Interactions</strong>

                <span>
                  Check medicine interactions
                </span>
              </div>

              <b>→</b>

            </Link>


            <Link
              to="/prescriptions"
              className="user-quick-card"
            >

              <div className="user-quick-icon">
                📋
              </div>

              <div>
                <strong>My Prescriptions</strong>

                <span>
                  View your prescriptions
                </span>
              </div>

              <b>→</b>

            </Link>

          </div>

        </div>


        {/* MY INFORMATION */}

        <div className="user-panel my-info-panel">

          <div className="user-panel-heading">

            <div>
              <h2>My Information</h2>

              <p>
                Your saved MedMatch information
              </p>
            </div>

          </div>


          <Link
            to="/favorites"
            className="user-info-row"
          >

            <div className="user-info-icon">
              ♥
            </div>

            <div>
              <strong>Favorite Medicines</strong>

              <span>
                {stats.favorites} saved medicine
                {stats.favorites !== 1 ? "s" : ""}
              </span>
            </div>

            <b>→</b>

          </Link>


          <Link
            to="/prescriptions"
            className="user-info-row"
          >

            <div className="user-info-icon">
              📋
            </div>

            <div>
              <strong>Prescriptions</strong>

              <span>
                {stats.prescriptions} prescription
                {stats.prescriptions !== 1 ? "s" : ""}
              </span>
            </div>

            <b>→</b>

          </Link>


          <Link
            to="/medicines"
            className="user-info-row"
          >

            <div className="user-info-icon">
              🔎
            </div>

            <div>
              <strong>Medicine Database</strong>

              <span>
                {stats.medicines} medicines available
              </span>
            </div>

            <b>→</b>

          </Link>

        </div>

      </div>


      {/* =====================================
          INFORMATION BAR
          ===================================== */}

      <div className="user-info-banner">

        <div className="user-banner-icon">
          💡
        </div>

        <div>
          <strong>MedMatch Information</strong>

          <p>
            Search medicines, check known interactions,
            manage prescriptions and find pharmacies
            from one centralized system.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;