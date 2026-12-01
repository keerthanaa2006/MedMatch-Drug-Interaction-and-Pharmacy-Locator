import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMedicines: 0,
    totalPharmacies: 0,
    totalInteractions: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {

      const response = await api.get(
        "/api/admin/stats"
      );

      setStats(response.data);

    } catch (error) {

      console.error(
        "Unable to load dashboard statistics:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  const totalRecords =
    stats.totalMedicines +
    stats.totalPharmacies +
    stats.totalInteractions;

  const medicinePercent =
    totalRecords > 0
      ? (stats.totalMedicines / totalRecords) * 100
      : 0;

  const pharmacyPercent =
    totalRecords > 0
      ? (stats.totalPharmacies / totalRecords) * 100
      : 0;

  const interactionPercent =
    totalRecords > 0
      ? (stats.totalInteractions / totalRecords) * 100
      : 0;

  return (
    <div className="admin-dashboard-page">

      {/* ================= HEADER ================= */}

      <div className="admin-top-section">

        <div>

          <div className="admin-label">
            MEDMATCH ADMINISTRATION
          </div>

          <h1>
            Admin Dashboard
          </h1>

          <p>
            Monitor and manage medicines,
            pharmacies and medicine interactions.
          </p>

        </div>

        <div className="admin-status-box">

          <div className="status-dot"></div>

          <div>
            <span>System Status</span>
            <strong>Operational</strong>
          </div>

        </div>

      </div>


      {/* ================= STATISTICS ================= */}

      <div className="admin-stat-grid">

        {/* USERS */}

        <div className="admin-stat">

          <div className="admin-stat-icon users-icon">
            👥
          </div>

          <div>

            <span>Total Users</span>

            <strong>
              {loading
                ? "..."
                : stats.totalUsers}
            </strong>

            <small>
              Registered accounts
            </small>

          </div>

        </div>


        {/* MEDICINES */}

        <div className="admin-stat">

          <div className="admin-stat-icon medicine-icon">
            💊
          </div>

          <div>

            <span>Medicines</span>

            <strong>
              {loading
                ? "..."
                : stats.totalMedicines}
            </strong>

            <small>
              Medicine records
            </small>

          </div>

        </div>


        {/* PHARMACIES */}

        <div className="admin-stat">

          <div className="admin-stat-icon pharmacy-icon">
            🏥
          </div>

          <div>

            <span>Pharmacies</span>

            <strong>
              {loading
                ? "..."
                : stats.totalPharmacies}
            </strong>

            <small>
              Pharmacy records
            </small>

          </div>

        </div>


        {/* INTERACTIONS */}

        <div className="admin-stat">

          <div className="admin-stat-icon interaction-icon">
            ⚕
          </div>

          <div>

            <span>Interactions</span>

            <strong>
              {loading
                ? "..."
                : stats.totalInteractions}
            </strong>

            <small>
              Interaction records
            </small>

          </div>

        </div>

      </div>


      {/* ================= MAIN CONTENT ================= */}

      <div className="admin-main-grid">

        {/* SYSTEM OVERVIEW */}

        <div className="admin-panel overview-panel">

          <div className="panel-heading">

            <div>

              <h2>
                System Overview
              </h2>

              <p>
                Current distribution of MedMatch data
              </p>

            </div>

            <span className="record-count">
              {totalRecords} records
            </span>

          </div>


          <div className="overview-content">

            {/* DONUT */}

            <div className="donut-area">

              <div
                className="donut-chart"
                style={{
                  background: `conic-gradient(
                    #087f5b 0% ${medicinePercent}%,
                    #20a77a ${medicinePercent}% ${
                    medicinePercent + pharmacyPercent
                  }%,
                    #f0a500 ${
                      medicinePercent + pharmacyPercent
                    }% 100%
                  )`,
                }}
              >

                <div className="donut-center">

                  <strong>
                    {totalRecords}
                  </strong>

                  <span>
                    Total Records
                  </span>

                </div>

              </div>

            </div>


            {/* DATA BREAKDOWN */}

            <div className="data-breakdown">

              <h3>
                Data Distribution
              </h3>


              <div className="breakdown-item">

                <div className="breakdown-label">

                  <span className="green-dot"></span>

                  <span>
                    Medicines
                  </span>

                </div>

                <strong>
                  {stats.totalMedicines}
                </strong>

              </div>


              <div className="breakdown-item">

                <div className="breakdown-label">

                  <span className="light-green-dot"></span>

                  <span>
                    Pharmacies
                  </span>

                </div>

                <strong>
                  {stats.totalPharmacies}
                </strong>

              </div>


              <div className="breakdown-item">

                <div className="breakdown-label">

                  <span className="orange-dot"></span>

                  <span>
                    Interactions
                  </span>

                </div>

                <strong>
                  {stats.totalInteractions}
                </strong>

              </div>


              <div className="distribution-bar">

                <div
                  className="bar-medicine"
                  style={{
                    width: `${medicinePercent}%`,
                  }}
                ></div>

                <div
                  className="bar-pharmacy"
                  style={{
                    width: `${pharmacyPercent}%`,
                  }}
                ></div>

                <div
                  className="bar-interaction"
                  style={{
                    width: `${interactionPercent}%`,
                  }}
                ></div>

              </div>

              <small>
                Medicines, pharmacies and interaction records
              </small>

            </div>

          </div>

        </div>


        {/* QUICK MANAGEMENT */}

        <div className="admin-panel management-panel">

          <div className="panel-heading">

            <div>

              <h2>
                Quick Management
              </h2>

              <p>
                Access administrative tools
              </p>

            </div>

          </div>


          <div className="management-list">

            {/* MEDICINES */}

            <Link
              to="/admin/medicines"
              className="management-item"
            >

              <div className="management-icon">
                💊
              </div>

              <div className="management-text">

                <strong>
                  Medicines
                </strong>

                <span>
                  Add, update and delete medicines
                </span>

              </div>

              <span className="management-arrow">
                →
              </span>

            </Link>


            {/* PHARMACIES */}

            <Link
              to="/admin/pharmacies"
              className="management-item"
            >

              <div className="management-icon">
                🏥
              </div>

              <div className="management-text">

                <strong>
                  Pharmacies
                </strong>

                <span>
                  Manage pharmacy information
                </span>

              </div>

              <span className="management-arrow">
                →
              </span>

            </Link>


            {/* INTERACTIONS */}

            <Link
              to="/admin/interactions"
              className="management-item"
            >

              <div className="management-icon">
                ⚕
              </div>

              <div className="management-text">

                <strong>
                  Interactions
                </strong>

                <span>
                  Manage medicine interactions
                </span>

              </div>

              <span className="management-arrow">
                →
              </span>

            </Link>

          </div>

        </div>

      </div>


      {/* ================= BOTTOM INFORMATION ================= */}

      <div className="admin-bottom-grid">

        {/* CENTRALIZED DATA */}

        <div className="info-card">

          <div className="info-icon">
            🗄️
          </div>

          <div>

            <strong>
              Centralized Data
            </strong>

            <p>
              Medicine, pharmacy and interaction
              information is managed from one system.
            </p>

          </div>

        </div>


        {/* SECURE ADMINISTRATION */}

        <div className="info-card">

          <div className="info-icon">
            🔐
          </div>

          <div>

            <strong>
              Secure Administration
            </strong>

            <p>
              Administrative features are protected
              using role-based access control.
            </p>

          </div>

        </div>


        {/* ADMINISTRATOR ACCESS */}

        <div className="info-card">

          <div className="info-icon">
            👤
          </div>

          <div>

            <strong>
              Administrator Access
            </strong>

            <p>
              Administrators can securely manage
              system information using role-based
              access control.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;