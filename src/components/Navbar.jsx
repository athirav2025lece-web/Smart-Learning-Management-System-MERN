
import React from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  GraduationCap,
} from "lucide-react";

function Navbar({
  studentName = "Student",
  searchQuery = "",
  onSearchChange = () => {},
  searchResults = [],
}) {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <div className="logo">
        <GraduationCap size={30} />
        <h2>SmartLearing</h2>
      </div>

      <div className="search-container">
        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search courses, assignments..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {searchQuery.trim() !== "" && (
          <div className="search-results">

            {searchResults.length > 0 ? (
              searchResults.map((item) => (
                <div
                  key={item.id}
                  className="search-result-item"
                  onClick={() => {
                    navigate(item.path);
                    onSearchChange("");
                  }}
                >
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.type}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">
                No matching courses or assignments found.
              </p>
            )}

          </div>
        )}
      </div>

      <div className="profile">
        <Bell size={22} />

        <div className="avatar">
          {studentName.charAt(0).toUpperCase()}
        </div>

        <span>{studentName}</span>
      </div>

    </nav>
  );
}

export default Navbar;
