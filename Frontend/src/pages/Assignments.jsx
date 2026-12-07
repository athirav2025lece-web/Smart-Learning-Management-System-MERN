
import React, { useState } from "react";
import {
  Search,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

import { assignments } from "../Hooks/Assignments";
import "./Assignment.css";

const Assignments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch =
      assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      assignment.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const completedCount = assignments.filter(
    (item) => item.status.toLowerCase() === "completed"
  ).length;

  const pendingCount = assignments.filter(
    (item) => item.status.toLowerCase() === "pending"
  ).length;

  return (
    <div className="assignments-page">
      <div className="assignments-header">
        <div>
          <h1>My Assignments</h1>
          <p>Manage your assignments and track your submissions.</p>
        </div>

        <div className="assignment-total">
          <ClipboardList size={21} />
          <span>{assignments.length} Assignments</span>
        </div>
      </div>

      <div className="assignment-stats">
        <div className="assignment-stat-card">
          <div className="assignment-stat-icon total-icon">
            <ClipboardList size={23} />
          </div>
          <div>
            <h3>{assignments.length}</h3>
            <p>Total Assignments</p>
          </div>
        </div>

        <div className="assignment-stat-card">
          <div className="assignment-stat-icon completed-icon">
            <CheckCircle size={23} />
          </div>
          <div>
            <h3>{completedCount}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="assignment-stat-card">
          <div className="assignment-stat-icon pending-icon">
            <Clock size={23} />
          </div>
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="assignment-filters">
        <div className="assignment-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search assignments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Assignments</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="assignment-list">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map((assignment) => (
            <div className="assignment-card" key={assignment.id}>
              <div className="assignment-main">
                <div className="assignment-icon">
                  <ClipboardList size={23} />
                </div>

                <div className="assignment-details">
                  <h3>{assignment.title}</h3>
                  <p>{assignment.subject}</p>
                  <span className="assignment-deadline">
                    <Clock size={15} />
                    Deadline: {assignment.deadline}
                  </span>
                </div>
              </div>

              <div
                className={`assignment-status ${
                  assignment.status.toLowerCase() === "completed"
                    ? "status-completed"
                    : "status-pending"
                }`}
              >
                {assignment.status.toLowerCase() === "completed" ? (
                  <CheckCircle size={16} />
                ) : (
                  <AlertCircle size={16} />
                )}
                {assignment.status}
              </div>
            </div>
          ))
        ) : (
          <div className="no-assignments">
            <ClipboardList size={35} />
            <h3>No assignments found</h3>
            <p>Try changing your search or status filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;
