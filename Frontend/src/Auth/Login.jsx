
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { z } from "zod";

import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import "./Login.css";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must contain at least 6 characters"),
});

const Login = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = loginSchema.safeParse(user);

    if (!result.success) {
      const newErrors = {};

      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message;
      });

      setErrors(newErrors);
      return;
    }

    setErrors({});

    // Temporary frontend navigation.
    // Real backend authentication will be added later.
    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      {/* Left Section */}
      <div className="login-left">

        <div className="login-brand">
          <div className="login-logo">
            <GraduationCap size={30} />
          </div>

          <h2>SmartLearning</h2>
        </div>

        <div className="login-content">
          <h1>Welcome Back!</h1>

          <p>
            Continue your learning journey.
            Sign in to access your courses and assignments.
          </p>

          <div className="login-features">
            <div>✓ Track your learning progress</div>
            <div>✓ Manage your assignments</div>
            <div>✓ Stay updated with schedules</div>
          </div>
        </div>

        <div className="login-footer">
          © 2026 SmartLearning. All rights reserved.
        </div>

      </div>

      {/* Right Section */}
      <div className="login-right">

        <div className="login-card">

          <div className="login-heading">
            <h1>Sign In</h1>
            <p>Enter your account details to continue</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="login-form-group">
              <label>Email Address</label>

              <div className="login-input-box">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={user.email}
                  onChange={handleChange}
                />
              </div>

              {errors.email && (
                <span className="login-error">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="login-form-group">
              <label>Password</label>

              <div className="login-input-box">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={user.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {errors.password && (
                <span className="login-error">
                  {errors.password}
                </span>
              )}
            </div>

            {/* Remember Me */}
            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="login-button"
            >
              Sign In
            </button>

          </form>

          <div className="login-signup">
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
