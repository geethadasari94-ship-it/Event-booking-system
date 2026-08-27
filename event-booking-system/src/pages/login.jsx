import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [forgotEmail, setForgotEmail] = useState("");

  const [errors, setErrors] = useState({});

  // Login input changes
  const handleLoginChange = (e) => {
    const { name, value } = e.target;

    setLoginData({
      ...loginData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // Login validation
  const validateLogin = () => {
    const newErrors = {};

    if (!loginData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(loginData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!loginData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (loginData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // Login submit
  const handleLogin = (e) => {
    e.preventDefault();

    const validationErrors = validateLogin();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert("Login successful!");

    // Navigate to home page
    navigate("/");
  };

  // Forgot password submit
  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (!forgotEmail.trim()) {
      setErrors({
        forgotEmail: "Email is required",
      });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(forgotEmail)) {
      setErrors({
        forgotEmail: "Enter a valid email address",
      });
      return;
    }

    alert("Password reset link has been sent to your email.");

    setForgotEmail("");
    setShowForgotPassword(false);
    setErrors({});
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        {!showForgotPassword ? (
          <>
            {/* LOGIN HEADER */}

            <div className="auth-header">
              <h1>Welcome Back 👋</h1>

              <p>
                Login to your account
              </p>
            </div>

            {/* LOGIN FORM */}

            <form onSubmit={handleLogin}>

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
                  value={loginData.email}
                  onChange={handleLoginChange}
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
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleLoginChange}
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

              {/* FORGOT PASSWORD */}

              <div className="forgot-container">

                <button
                  type="button"
                  className="forgot-button"
                  onClick={() => {
                    setShowForgotPassword(true);
                    setErrors({});
                  }}
                >
                  Forgot Password?
                </button>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="auth-button"
              >
                Login
              </button>

            </form>

            {/* REGISTER LINK */}

            <div className="auth-footer">

              <p>
                Don't have an account?{" "}

                <Link to="/register">
                  Create Account
                </Link>
              </p>

            </div>
          </>
        ) : (

          <>
            {/* FORGOT PASSWORD HEADER */}

            <div className="auth-header">

              <h1>Forgot Password?</h1>

              <p>
                Enter your email to reset your password
              </p>

            </div>

            {/* FORGOT PASSWORD FORM */}

            <form onSubmit={handleForgotPassword}>

              <div className="form-group">

                <label htmlFor="forgotEmail">
                  Email Address
                </label>

                <input
                  type="email"
                  id="forgotEmail"
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChange={(e) => {
                    setForgotEmail(e.target.value);
                    setErrors({});
                  }}
                />

                {errors.forgotEmail && (
                  <span className="error-message">
                    {errors.forgotEmail}
                  </span>
                )}

              </div>

              <button
                type="submit"
                className="auth-button"
              >
                Send Reset Link
              </button>

            </form>

            {/* BACK TO LOGIN */}

            <div className="auth-footer">

              <button
                type="button"
                className="back-login"
                onClick={() => {
                  setShowForgotPassword(false);
                  setErrors({});
                }}
              >
                ← Back to Login
              </button>

            </div>

          </>
        )}

      </div>
    </div>
  );
};

export default Login;