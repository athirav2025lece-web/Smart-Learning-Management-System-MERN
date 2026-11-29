
import React, { useState } from "react";

function Settings() {
  const [name, setName] = useState("Student");
  const [email, setEmail] = useState("student@gmail.com");

  return (
    <div>
      <h1>Settings</h1>
      <p>Manage your student profile.</p>

      <div className="detail-card settings-card">
        <label>Student Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          className="custom-button"
          onClick={() => alert("Profile updated for this session!")}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;
