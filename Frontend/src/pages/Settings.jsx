
import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Bell,
  ShieldCheck,
  Save,
  Lock,
  Settings as SettingsIcon
} from "lucide-react";

import "./Settings.css";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Athira",
    email: "athira@gmail.com",
    phone: ""
  });

  const [notifications, setNotifications] = useState({
    assignments: true,
    courseUpdates: true,
    reminders: false
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));

    setMessage("");
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;

    setNotifications((previous) => ({
      ...previous,
      [name]: checked
    }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setMessage("Profile updated successfully!");
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your profile and account preferences.</p>
        </div>

        <div className="settings-header-icon">
          <SettingsIcon size={22} />
          <span>Account Settings</span>
        </div>
      </div>

      <div className="settings-layout">

        {/* Profile Settings */}
        <section className="settings-card">
          <div className="settings-section-title">
            <div className="settings-icon profile-settings-icon">
              <User size={22} />
            </div>

            <div>
              <h2>Profile Information</h2>
              <p>Update your personal information.</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile}>
            <div className="profile-avatar">
              {profile.name.charAt(0).toUpperCase() || "S"}
            </div>

            <div className="settings-form-group">
              <label>Full Name</label>
              <div className="settings-input">
                <User size={18} />
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
            </div>

            <div className="settings-form-group">
              <label>Email Address</label>
              <div className="settings-input">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="settings-form-group">
              <label>Phone Number</label>
              <div className="settings-input">
                <Phone size={18} />
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <button className="save-settings-btn" type="submit">
              <Save size={17} />
              Save Profile
            </button>

            {message && (
              <p className="settings-success-message">{message}</p>
            )}
          </form>
        </section>

        {/* Notification Settings */}
        <section className="settings-card">
          <div className="settings-section-title">
            <div className="settings-icon notification-settings-icon">
              <Bell size={22} />
            </div>

            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to receive.</p>
            </div>
          </div>

          <div className="notification-option">
            <div>
              <h3>Assignment Notifications</h3>
              <p>Receive updates about assignments and deadlines.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                name="assignments"
                checked={notifications.assignments}
                onChange={handleNotificationChange}
              />
              <span className="settings-slider"></span>
            </label>
          </div>

          <div className="notification-option">
            <div>
              <h3>Course Updates</h3>
              <p>Receive notifications about new course content.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                name="courseUpdates"
                checked={notifications.courseUpdates}
                onChange={handleNotificationChange}
              />
              <span className="settings-slider"></span>
            </label>
          </div>

          <div className="notification-option">
            <div>
              <h3>Study Reminders</h3>
              <p>Receive reminders about your learning schedule.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                name="reminders"
                checked={notifications.reminders}
                onChange={handleNotificationChange}
              />
              <span className="settings-slider"></span>
            </label>
          </div>
        </section>

        {/* Security Settings */}
        <section className="settings-card security-card">
          <div className="settings-section-title">
            <div className="settings-icon security-settings-icon">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2>Account Security</h2>
              <p>Manage your account security.</p>
            </div>
          </div>

          <div className="security-option">
            <div className="security-option-icon">
              <Lock size={20} />
            </div>

            <div>
              <h3>Password</h3>
              <p>Change your account password securely.</p>
            </div>

            <span className="security-status">Protected</span>
          </div>

          <p className="security-note">
            Password changes will be enabled when your frontend is connected
            to the backend authentication API.
          </p>
        </section>

      </div>
    </div>
  );
};

export default Settings;
