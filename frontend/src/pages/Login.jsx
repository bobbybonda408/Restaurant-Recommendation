import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [activeTab, setActiveTab] = useState("user");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const validateForm = () => {
  let newErrors = {};

  if (!email.trim()) {
    newErrors.email = "Email is required";
  }

  if (!password.trim()) {
    newErrors.password = "Password is required";
  }

  // Admin validation
  if (
    activeTab === "admin" &&
    (email !== "admin@admin" || password !== "admin")
  ) {
    newErrors.password = "Invalid admin credentials";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const handleLogin = () => {
  if (validateForm()) {
    if (activeTab === "user") {
      navigate("/home");
    } else {
      navigate("/admin");
    }
  }
};
  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        background:
          "linear-gradient(135deg, #fff8f0 0%, #ffe4cc 50%, #ffd1a3 100%)",
      }}
    >
      <div
        className="card border-0 shadow-lg p-5"
        style={{
          width: "450px",
          borderRadius: "30px",
          background: "rgba(255,255,255,0.95)",
        }}
      >
        <div className="text-center mb-4">
          <h1 className="fw-bold">
            <span style={{ color: "#1e293b" }}>Dine</span>
            <span style={{ color: "#ff7a00" }}>Finder</span>
          </h1>

          <p className="text-secondary">
            Welcome to Restaurant Recommendation System
          </p>
        </div>

        {/* Tabs */}
        <div className="d-flex mb-4">
          <button
            className={`btn w-50 ${
              activeTab === "user" ? "btn-warning text-white" : "btn-light"
            }`}
            style={{ borderRadius: "50px 0 0 50px" }}
            onClick={() => setActiveTab("user")}
          >
            👤 User Login
          </button>

          <button
            className={`btn w-50 ${
              activeTab === "admin" ? "btn-warning text-white" : "btn-light"
            }`}
            style={{ borderRadius: "0 50px 50px 0" }}
            onClick={() => setActiveTab("admin")}
          >
            👨‍💼 Admin Login
          </button>
        </div>

        {/* Form */}
        <div className="form-floating mb-3">
  <input
    type="email"
    className={`form-control ${errors.email ? "is-invalid" : ""}`}
    id="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
  <label>Email Address</label>
  <div className="invalid-feedback">
    {errors.email}
  </div>
</div>

       <div className="form-floating mb-4">
  <input
    type="password"
    className={`form-control ${errors.password ? "is-invalid" : ""}`}
    id="password"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  <label>Password</label>
  <div className="invalid-feedback">
    {errors.password}
  </div>
</div>

        <button
          className="btn text-white fw-bold w-100"
          style={{
            background: "linear-gradient(to right,#ff9800,#ff5722)",
            borderRadius: "50px",
            height: "55px",
            border: "none",
          }}
          onClick={handleLogin}
        >
          {activeTab === "user"
            ? "Login as User"
            : "Login as Admin"}
        </button>

        <div className="text-center mt-4">
          <small className="text-muted">
            {activeTab === "user"
              ? "Find your favorite restaurants 🍽"
              : "Manage restaurants and users ⚙️"}
          </small>
        </div>
      </div>
    </div>
  );
}


export default Login;