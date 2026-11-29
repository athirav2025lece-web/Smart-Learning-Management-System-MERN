
  
import React from "react";
import { courses } from "../Hooks/Courses";

function Courses() {
  return (
    <div className="courses-page">
      <h1>My Courses</h1>
      <p className="page-description">
        View all your enrolled courses and track your learning progress.
      </p>

      <div className="courses-grid">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <h2>{course.name}</h2>

            <p>{course.description}</p>

            <p>
              <strong>Instructor:</strong> {course.teacher}
            </p>

            <p>
              <strong>Duration:</strong> {course.duration}
            </p>

            <div className="course-progress">
              <div className="progress-heading">
                <strong>Progress</strong>
                <span>{course.progress}%</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
