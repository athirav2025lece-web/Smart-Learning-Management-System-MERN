
import React, { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import Login from "./Auth/Login";
import Signup from "./Auth/Signup";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Schedule from "./pages/Schedule";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";

import { courses } from "./Hooks/Courses";
import { assignments } from "./Hooks/Assignments";

import "./App.css";

// Main Layout
const Layout = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = [
    ...courses
      .filter((course) =>
        `${course.name} ${course.teacher}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      )
      .map((course) => ({
        title: course.name,
        subtitle: `Instructor: ${course.teacher}`,
        path: "/courses"
      })),

    ...assignments
      .filter((assignment) =>
        `${assignment.title} ${assignment.subject}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      )
      .map((assignment) => ({
        title: assignment.title,
        subtitle: assignment.subject,
        path: "/assignments"
      }))
  ];

  return (
    <div className="app-layout">

      <Navbar
        studentName="Athira"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchQuery.trim() ? searchResults : []}
      />

      <div className="main-layout">
        <Sidebar />

        <main className="page-content">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

// Application Routes
const App = () => {
  return (
    <Routes>

      {/* Login and Signup */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      {/* Dashboard Layout */}
      <Route element={<Layout />}>

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/assignments" element={<Assignments />} />

        <Route path="/schedule" element={<Schedule />} />

        <Route path="/progress" element={<Progress />} />

        <Route path="/settings" element={<Settings />} />

      </Route>

      {/* Invalid URL */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
};

export default App;
