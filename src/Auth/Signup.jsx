
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import "./Signup.css";

const signupSchema = z.object({
  name: z.string().min(3, "Name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must contain at least 6 characters"),
  confirmPassword: z.string(),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

const Signup = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

    const result = signupSchema.safeParse(user);

    if (!result.success) {
      const newErrors = {};

      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message;
      });

      setErrors(newErrors);
      return;
    }

    setErrors({});

    // Temporary frontend-only signup.
    // Later we will save the student in MongoDB.
    navigate("/login");
  };

  return (
    <div className="signup-container">

      {/* Left Section */}
      <div className="signup-left">

        <div className="signup-brand">
          <div className="signup-logo">
            <GraduationCap size={30} />
          </div>

          <h2>SmartLearning</h2>
        </div>

        <div className="signup-content">
          <h1>Start Learning Today!</h1>

          <p>
            Create your account and explore a smarter
            way to manage your learning journey.
          </p>

          <div className="signup-features">
            <div>✓ Access your learning dashboard</div>
            <div>✓ Organize your courses</div>
            <div>✓ Track your academic progress</div>
          </div>
        </div>

        <div className="signup-footer">
          © 2026 SmartLearning. All rights reserved.
        </div>

      </div>

      {/* Right Section */}
      <div className="signup-right">

        <div className="signup-card">

          <div className="signup-heading">
            <h1>Create Account</h1>
            <p>Register to start your learning journey</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="signup-form-group">
              <label>Full Name</label>

              <div className="signup-input-box">
                <User size={19} />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={user.name}
                  onChange={handleChange}
                />
              </div>

              {errors.name && (
                <span className="signup-error">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="signup-form-group">
              <label>Email Address</label>

              <div className="signup-input-box">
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
                <span className="signup-error">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="signup-form-group">
              <label>Password</label>

              <div className="signup-input-box">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={user.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {errors.password && (
                <span className="signup-error">
                  {errors.password}
                </span>
              )}
            </div>

            {/* Confirm Password */}
            <div className="signup-form-group">
              <label>Confirm Password</label>

              <div className="signup-input-box">
                <Lock size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={user.confirmPassword}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <span className="signup-error">
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="signup-button"
            >
              Create Account
            </button>

          </form>

          <div className="signup-login">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Signup;
