import React from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { logout } from "../store/authSlice";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { isAuthenticated, username, role } = useSelector(
    (state) => state.auth
  );

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Hide logged-in navigation on login/register pages
  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-brand">
        MedMatch
      </Link>

      <div className="navbar-links">

        {/* Patient navigation */}
        {isAuthenticated &&
          !isAuthPage &&
          role !== "ADMIN" && (
            <>
              <Link to="/medicines">
                Medicines
              </Link>

              <Link to="/pharmacies">
                Pharmacies
              </Link>

              <Link to="/interactions">
                Interactions
              </Link>

              <Link to="/prescriptions">
                Prescriptions
              </Link>

              <Link to="/favorites">
                Favorites
              </Link>
            </>
          )}

        {/* Admin navigation */}
        {isAuthenticated &&
          !isAuthPage &&
          role === "ADMIN" && (
            <Link to="/admin">
              Admin
            </Link>
          )}

        {/* Login/Register */}
        {!isAuthenticated && (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

        {/* Logged-in user */}
        {isAuthenticated && !isAuthPage && (
          <>
            <span className="username">
              {username}
            </span>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;