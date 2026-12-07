
import React, { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import Login from "./Auth/Login";
import Signup from "./Auth/Signup";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Schedule from "./pages/Schedule";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import { courses } from "./Hooks/Courses";
import { assignments } from "./Hooks/Assignments";

import "./App.css";

function Layout() {
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.toLowerCase().trim();

  const searchResults = query
    ? [
        ...courses
          .filter((course) =>
            `${course.name} ${course.teacher}`
              .toLowerCase()
              .includes(query)
          )
          .map((course) => ({
            id: `course-${course.id}`,
            title: course.name,
            type: "Course",
            path: "/courses",
          })),

        ...assignments
          .filter((item) =>
            `${item.title} ${item.subject} ${item.status}`
              .toLowerCase()
              .includes(query)
          )
          .map((item) => ({
            id: `assignment-${item.id}`,
            title: item.title,
            type: "Assignment",
            path: "/assignments",
          })),
      ]
    : [];

  return (
    <div className="app-layout">

      <Navbar
        studentName="Athira"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
      />

      <div className="main-layout">

        <Sidebar />

        <main className="page-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>

      {/* Default Route */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Authentication Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard Pages */}
      <Route element={<Layout />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
          path="/assignments"
          element={<Assignments />}
        />

        <Route
          path="/schedule"
          element={<Schedule />}
        />

        <Route
          path="/progress"
          element={<Progress />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Route>

      {/* Invalid URL */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;
