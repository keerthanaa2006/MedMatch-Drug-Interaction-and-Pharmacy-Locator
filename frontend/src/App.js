import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";

import "./App.css";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MedicineSearch from "./pages/MedicineSearch";
import MedicineDetails from "./pages/MedicineDetails";
import PharmacyLocator from "./pages/PharmacyLocator";
import Favorites from "./pages/Favorites";
import InteractionChecker from "./pages/InteractionChecker";
import Prescriptions from "./pages/Prescriptions";
import AdminDashboard from "./pages/AdminDashboard";
import AdminInteractions from "./pages/AdminInteractions";
import AdminMedicines from "./pages/AdminMedicines";
import AdminPharmacies from "./pages/AdminPharmacies";

function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { isAuthenticated, role } = useSelector(
    (state) => state.auth
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Patient */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicines"
          element={
            <ProtectedRoute>
              <MedicineSearch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicines/:id"
          element={
            <ProtectedRoute>
              <MedicineDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pharmacies"
          element={
            <ProtectedRoute>
              <PharmacyLocator />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/interactions"
          element={
            <ProtectedRoute>
              <InteractionChecker />
            </ProtectedRoute>
          }
        />

        <Route
          path="/prescriptions"
          element={
            <ProtectedRoute>
              <Prescriptions />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
       <Route
  path="/admin/interactions"
  element={
    <AdminRoute>
      <AdminInteractions />
    </AdminRoute>
  }
/>
       {/* Admin Medicine Management */}
<Route
  path="/admin/medicines"
  element={
    <AdminRoute>
      <AdminMedicines />
    </AdminRoute>
  }
/>
        <Route
  path="/admin/pharmacies"
  element={
    <AdminRoute>
      <AdminPharmacies />
    </AdminRoute>
  }
/>

        {/* Anything unknown */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;