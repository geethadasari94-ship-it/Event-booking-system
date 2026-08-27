import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  // Input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setRegisterData({
      ...registerData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // Registration validation
  const validateRegister = () => {
    const newErrors = {};

    // Name validation
    if (!registerData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (registerData.name.trim().length < 3) {
      newErrors.name =
        "Name must be at least 3 characters";
    }

    // Email validation
    if (!registerData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(registerData.email)) {
      newErrors.email =
        "Enter a valid email address";
    }

    // Password validation
    if (!registerData.password.trim()) {
      newErrors.password =
        "Password is required";
    } else if (registerData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    // Confirm password validation
    if (!registerData.confirmPassword.trim()) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      registerData.password !==
      registerData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    return newErrors;
  };

  // Registration submit
  const handleRegister = (e) => {
    e.preventDefault();

    const validationErrors =
      validateRegister();

    if (
      Object.keys(validationErrors).length > 0
    ) {
      setErrors(validationErrors);
      return;
    }

    alert("Registration successful!");

    // Navigate to login page
    navigate("/login");
  };

  return (
    <div className="auth-container">

      <div className="auth-card register-card">

        {/* HEADER */}

        <div className="auth-header">

          <h1>Create Account 🚀</h1>

          <p>
            Register to get started
          </p>

        </div>

        {/* FORM */}

        <form onSubmit={handleRegister}>

          {/* FULL NAME */}

          <div className="form-group">

            <label htmlFor="name">
              Full Name
            </label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={registerData.name}
              onChange={handleChange}
            />

            {errors.name && (
              <span className="error-message">
                {errors.name}
              </span>
            )}

          </div>

          {/* EMAIL */}

          <div className="form-group">

            <label htmlFor="email">
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={registerData.email}
              onChange={handleChange}
            />

            {errors.email && (
              <span className="error-message">
                {errors.email}
              </span>
            )}

          </div>

          {/* PASSWORD */}

          <div className="form-group">

            <label htmlFor="password">
              Password
            </label>

            <div className="password-wrapper">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                id="password"
                name="password"
                placeholder="Create a password"
                value={registerData.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.password && (
              <span className="error-message">
                {errors.password}
              </span>
            )}

          </div>

          {/* CONFIRM PASSWORD */}

          <div className="form-group">

            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className="password-wrapper">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={
                  registerData.confirmPassword
                }
                onChange={handleChange}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

            {errors.confirmPassword && (
              <span className="error-message">
                {errors.confirmPassword}
              </span>
            )}

          </div>

          {/* REGISTER BUTTON */}

          <button
            type="submit"
            className="auth-button"
          >
            Create Account
          </button>

        </form>

        {/* LOGIN LINK */}

        <div className="auth-footer">

          <p>
            Already have an account?{" "}

            <Link to="/login">
              Login
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Register;