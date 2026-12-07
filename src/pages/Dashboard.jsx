
import React from "react";
import {
  BookOpen,
  ClipboardList,
  CheckCircle,
  TrendingUp,
  Clock,
  ArrowRight,
} from "lucide-react";

import { courses } from "../Hooks/Courses";
import { assignments } from "../Hooks/Assignments";

import "./Dashboard.css";

const Dashboard = () => {

  const totalCourses = 6;
  const totalAssignments = 12;
  const completedAssignments = 8;
  const overallProgress = 75;

  const stats = [
    {
      title: "Total Courses",
      value: totalCourses,
      icon: BookOpen,
      color: "blue",
      description: "Courses enrolled",
    },
    {
      title: "Assignments",
      value: totalAssignments,
      icon: ClipboardList,
      color: "purple",
      description: "Total assignments",
    },
    {
      title: "Completed",
      value: completedAssignments,
      icon: CheckCircle,
      color: "green",
      description: "Successfully completed",
    },
    {
      title: "Overall Progress",
      value: `${overallProgress}%`,
      icon: TrendingUp,
      color: "orange",
      description: "Your learning progress",
    },
  ];

  return (
    <div className="dashboard">

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div>
          <h1>Welcome back, Athira! 👋</h1>
          <p>
            Here's what's happening with your learning journey today.
          </p>
        </div>

        <div className="welcome-date">
          <Clock size={17} />
          <span>My Learning Dashboard</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">

        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={index}>

              <div className={`stat-icon ${stat.color}`}>
                <Icon size={24} />
              </div>

              <div className="stat-info">
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.description}</span>
              </div>

            </div>
          );
        })}

      </div>

      {/* Courses Section */}
      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>My Courses</h2>
            <p>Continue learning your enrolled courses</p>
          </div>

          <a href="/courses">
            View All <ArrowRight size={16} />
          </a>
        </div>

        <div className="dashboard-course-grid">

          {courses.slice(0, 4).map((course) => (

            <div className="dashboard-course-card" key={course.id}>

              <div className="course-card-top">
                <div className="course-icon">
                  <BookOpen size={22} />
                </div>

                <span className="course-label">Enrolled</span>
              </div>

              <h3>{course.name}</h3>

              <p className="course-teacher">
                Instructor: {course.teacher}
              </p>

              <div className="course-progress-heading">
                <span>Progress</span>
                <strong>{course.progress}%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${course.progress}%` }}
                />
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Assignments Section */}
      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>Recent Assignments</h2>
            <p>Keep track of your latest assignments</p>
          </div>

          <a href="/assignments">
            View All <ArrowRight size={16} />
          </a>
        </div>

        <div className="assignment-table-wrapper">

          <table className="assignment-table">

            <thead>
              <tr>
                <th>Assignment</th>
                <th>Subject</th>
                <th>Deadline</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {assignments.slice(0, 5).map((item) => (

                <tr key={item.id}>

                  <td className="assignment-title">
                    {item.title}
                  </td>

                  <td>{item.subject}</td>

                  <td>{item.deadline}</td>

                  <td>
                    <span
                      className={
                        item.status.toLowerCase() === "completed"
                          ? "status completed"
                          : "status pending"
                      }
                    >
                      {item.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
};

export default Dashboard;
