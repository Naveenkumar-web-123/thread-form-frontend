import React, { useState } from "react";
import "./account.css";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");

  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [forgotEmail, setForgotEmail] = useState("");

  const [forgotMessage, setForgotMessage] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setMessage("");
  };

  const clearErrors = () => {
    setErrors({
      name: "",
      email: "",
      password: "",
    });

    setMessage("");
    setShowPassword(false);
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Name Validation
    if (!isLogin && formData.name.trim().length < 3) {
      setErrors({
        ...errors,
        name: "Name must contain at least 3 characters.",
      });
      return;
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setErrors({
        ...errors,
        email: "Please enter a valid email address.",
      });
      return;
    }

    // Password Validation
    if (formData.password.length < 6) {
      setErrors({
        ...errors,
        password: "Password must contain at least 6 characters.",
      });
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // REGISTER
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      if (!isLogin) {
        const response = await fetch(
          `${API_URL}//api/users/register`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: formData.name.trim(),
              email: formData.email.trim().toLowerCase(),
              password: formData.password,
              phone: formData.phone || "",
              address: formData.address || "",
              city: formData.city || "",
              state: formData.state || "",
              pincode: formData.pincode || "",
            }),
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setMessage("Registration successful! Please login.");

        setIsLogin(true);

        setFormData({
          name: "",
          email: formData.email,
          password: "",
        });
      }

      // LOGIN
      else {
        const response = await fetch(`${API_URL}//api/users/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email.trim().toLowerCase(),
            password: formData.password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        // Save JWT Token
        localStorage.setItem("token", data.token);

        // Save User Details
        localStorage.setItem("loggedInUser", JSON.stringify(data.user));
        
        // Role Based Redirect
        if (data.user.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/my-account");
        }
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!forgotEmail.trim()) {
      setForgotMessage("Please enter your email address.");
      return;
    }

    if (!emailPattern.test(forgotEmail)) {
      setForgotMessage("Please enter a valid email address.");
      return;
    }

    setForgotMessage(
      "Password reset functionality will be connected with backend soon.",
    );
  };

  return (
    <main className="account-page">
      <div className="account-container">
        {/* Left Image Section */}

        <div className="account-image">
          <div className="account-image-content">
            <p>THREAD & FORM</p>

            <h1>Style Begins With You.</h1>

            <span>
              Discover your style and enjoy a better shopping experience.
            </span>
          </div>
        </div>

        {/* Right Form Section */}

        <div className="account-form-section">
          <div className="account-form-heading" data-aos="fade-up">
            <p>WELCOME TO THREAD & FORM</p>

            <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

            <span>
              {isLogin
                ? "Login to continue your shopping journey."
                : "Join us and discover your favourite styles."}
            </span>
          </div>

          {/* Login / Register Tabs */}

          <div className="account-tabs">
            <button
              type="button"
              className={isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(true);
                clearErrors();
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={!isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(false);
                clearErrors();
              }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} data-aos="fade-left">
            {/* Full Name */}

            {!isLogin && (
              <div className="account-input-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <p className="account-message">{errors.name}</p>
                )}
              </div>
            )}

            {/* Email */}

            <div className="account-input-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <p className="account-message">{errors.email}</p>
              )}
            </div>

            {/* Password */}

            <div className="account-input-group">
              <label>Password</label>

              <div className="account-password">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="account-message">{errors.password}</p>
              )}
            </div>

            {/* Forgot Password */}

            {isLogin && (
              <div className="account-forgot">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(true);
                    setForgotEmail("");
                    setForgotMessage("");
                  }}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit Button */}

            <button type="submit" className="account-submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Login"
                  : "Create Account"}
            </button>

            {/* Success Message */}

            {message && (
              <p
                style={{
                  color: "green",
                  textAlign: "center",
                  marginTop: "10px",
                }}
              >
                {message}
              </p>
            )}
          </form>

          {showForgotPassword && (
            <div className="forgot-password-section" data-aos="fade-up">
              <h3>Forgot Password?</h3>

              <p>Enter your registered email address to reset your password.</p>

              <form onSubmit={handleForgotPassword}>
                <div className="account-input-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={forgotEmail}
                    onChange={(e) => {
                      setForgotEmail(e.target.value);
                      setForgotMessage("");
                    }}
                  />
                </div>

                {forgotMessage && (
                  <p className="account-message">{forgotMessage}</p>
                )}

                <button type="submit" className="account-submit">
                  Reset Password
                </button>
              </form>

              <button
                type="button"
                className="forgot-back"
                onClick={() => {
                  setShowForgotPassword(false);
                  setForgotMessage("");
                }}
              >
                Back to Login
              </button>
            </div>
          )}

          {/* Bottom Login / Register */}

          <div className="account-bottom">
            {isLogin ? "Don't have an account?" : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                clearErrors();
              }}
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Account;
