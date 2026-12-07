
import React from "react";
import {
  TrendingUp,
  BookOpen,
  ClipboardList,
  CheckCircle,
  Target,
  Award
} from "lucide-react";

import { courses } from "../Hooks/Courses";
import "./Progress.css";

const Progress = () => {
  const totalCourses = courses.length;
  const completedAssignments = 8;
  const totalAssignments = 12;
  const overallProgress = 75;

  const completedCourses = courses.filter(
    (course) => course.progress === 100
  ).length;

  return (
    <div className="progress-page">
      <div className="progress-header">
        <div>
          <h1>My Learning Progress</h1>
          <p>Track your achievements and monitor your learning journey.</p>
        </div>

        <div className="progress-header-icon">
          <TrendingUp size={22} />
          <span>Performance Overview</span>
        </div>
      </div>

      <div className="overall-progress-card">
        <div className="overall-progress-info">
          <div>
            <span className="progress-label">Overall Progress</span>
            <h2>{overallProgress}%</h2>
            <p>Keep learning! You are making good progress.</p>
          </div>

          <div className="progress-award-icon">
            <Award size={38} />
          </div>
        </div>

        <div className="overall-progress-bar">
          <div
            className="overall-progress-fill"
            style={{ width: `${overallProgress}%` }}
          ></div>
        </div>

        <div className="overall-progress-footer">
          <span>Learning journey</span>
          <strong>{overallProgress}% completed</strong>
        </div>
      </div>

      <div className="progress-stats">
        <div className="progress-stat-card">
          <div className="progress-stat-icon courses-progress-icon">
            <BookOpen size={24} />
          </div>
          <div>
            <h3>{totalCourses}</h3>
            <p>Total Courses</p>
          </div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-icon completed-progress-icon">
            <CheckCircle size={24} />
          </div>
          <div>
            <h3>{completedCourses}</h3>
            <p>Completed Courses</p>
          </div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-icon assignments-progress-icon">
            <ClipboardList size={24} />
          </div>
          <div>
            <h3>{completedAssignments}/{totalAssignments}</h3>
            <p>Completed Assignments</p>
          </div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-icon target-progress-icon">
            <Target size={24} />
          </div>
          <div>
            <h3>{overallProgress}%</h3>
            <p>Learning Score</p>
          </div>
        </div>
      </div>

      <div className="course-progress-section">
        <div className="progress-section-header">
          <div>
            <h2>Course-wise Progress</h2>
            <p>Check your progress in each enrolled course.</p>
          </div>
        </div>

        <div className="course-progress-list">
          {courses.map((course) => (
            <div className="course-progress-item" key={course.id}>
              <div className="course-progress-heading">
                <div>
                  <h3>{course.name}</h3>
                  <p>Instructor: {course.teacher}</p>
                </div>

                <strong>{course.progress}%</strong>
              </div>

              <div className="progress-course-bar">
                <div
                  className="progress-course-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;
