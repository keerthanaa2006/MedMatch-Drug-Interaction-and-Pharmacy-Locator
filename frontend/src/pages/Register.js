import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });

    setError("");
    setMessage("");
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    if (/\s/.test(password)) {
      return "Password must not contain spaces.";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one capital letter.";
    }

    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one small letter.";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number.";
    }

    if (!/[!@#$%^&*(),.?":{}|<>_\-+=;[\]'/`~]/.test(password)) {
      return "Password must contain at least one special character.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    const passwordError = validatePassword(form.password);

    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const registrationData = {
        username: form.username,
        email: form.email,
        password: form.password,
      };

      await api.post(
        "/api/auth/register",
        registrationData
      );

      setMessage(
        "Registration successful. You can now login."
      );

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      console.error("Registration error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const password = form.password;

  const passwordChecks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>_\-+=;[\]'/`~]/.test(password),
    noSpace: !/\s/.test(password),
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1>MedMatch</h1>

        <h2>Create Patient Account</h2>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <label>Username</label>

          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={form.username}
            onChange={handleChange}
            required
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter strong password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {password.length > 0 && (
            <div className="password-requirements">

              <p>
                {passwordChecks.length ? "✓" : "✗"}
                {" "}At least 8 characters
              </p>

              <p>
                {passwordChecks.uppercase ? "✓" : "✗"}
                {" "}One capital letter
              </p>

              <p>
                {passwordChecks.lowercase ? "✓" : "✗"}
                {" "}One small letter
              </p>

              <p>
                {passwordChecks.number ? "✓" : "✗"}
                {" "}One number
              </p>

              <p>
                {passwordChecks.special ? "✓" : "✗"}
                {" "}One special character
              </p>

              <p>
                {passwordChecks.noSpace ? "✓" : "✗"}
                {" "}No spaces
              </p>

            </div>
          )}

          <label>Confirm Password</label>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Re-enter password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          {form.confirmPassword.length > 0 && (
            <p>
              {form.password === form.confirmPassword
                ? "✓ Passwords match"
                : "✗ Passwords do not match"}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="auth-link">
          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;