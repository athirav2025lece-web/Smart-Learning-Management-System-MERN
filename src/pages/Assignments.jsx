
import React from "react";
import { assignments } from "../Hooks/Assignments";

function Assignments() {
  return (
    <div>
      <h1>My Assignments</h1>
      <p>View your assignments and deadlines.</p>

      <div className="details-grid">
        {assignments.map((item) => (
          <div className="detail-card" key={item.id}>
            <h3>{item.title}</h3>
            <p>Subject: {item.subject}</p>
            <p>Deadline: {item.deadline}</p>
            <p>Status: {item.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;
