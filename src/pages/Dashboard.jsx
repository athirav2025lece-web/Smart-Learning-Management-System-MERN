
import React from "react";
import { courses } from "../Hooks/Courses";
import { assignments } from "../Hooks/Assignments";

function Dashboard() {
  const completed = assignments.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to your SmartLearing Dashboard!</p>

      <div className="details-grid">
        <div className="detail-card">
          <h3>Total Courses</h3>
          <h2>{courses.length}</h2>
        </div>

        <div className="detail-card">
          <h3>Total Assignments</h3>
          <h2>{assignments.length}</h2>
        </div>

        <div className="detail-card">
          <h3>Completed Assignments</h3>
          <h2>{completed}</h2>
        </div>

        <div className="detail-card">
          <h3>Average Progress</h3>
          <h2>
            {Math.round(
              courses.reduce((sum, c) => sum + c.progress, 0) /
              courses.length
            )}%
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
