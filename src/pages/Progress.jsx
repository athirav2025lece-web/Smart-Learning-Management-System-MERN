
import React from "react";
import { courses } from "../Hooks/Courses";

function Progress() {
  return (
    <div>
      <h1>My Learning Progress</h1>
      <p>Track your progress in each course.</p>

      {courses.map((course) => (
        <div className="detail-card" key={course.id}>
          <h3>{course.name}</h3>
          <p>Instructor: {course.teacher}</p>
          <p>{course.progress}% Completed</p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Progress;
