
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Search,
  Bell,
  User
} from "lucide-react";

import "./Navbar.css";

const Navbar = ({
  studentName = "Athira",
  searchQuery = "",
  onSearchChange,
  searchResults = []
}) => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <div className="navbar-logo">
          <GraduationCap size={25} />
        </div>
        <span>SmartLearning</span>
      </Link>

      <div className="navbar-search-container">
        <div className="navbar-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search courses, assignments..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </div>

        {searchQuery.trim() && (
          <div className="navbar-search-results">
            {searchResults.length > 0 ? (
              searchResults.map((result, index) => (
                <button
                  key={`${result.path}-${result.title}-${index}`}
                  className="navbar-search-result"
                  onClick={() => {
                    navigate(result.path);
                    onSearchChange?.("");
                  }}
                >
                  <strong>{result.title}</strong>
                  <span>{result.subtitle}</span>
                </button>
              ))
            ) : (
              <p className="no-search-results">No results found</p>
            )}
          </div>
        )}
      </div>

      <div className="navbar-actions">
        <button
          className="navbar-notification"
          type="button"
          aria-label="Notifications"
        >
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-profile">
          <div className="navbar-avatar">
            <User size={19} />
          </div>

          <div className="navbar-user-info">
            <strong>{studentName}</strong>
            <span>Student</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
