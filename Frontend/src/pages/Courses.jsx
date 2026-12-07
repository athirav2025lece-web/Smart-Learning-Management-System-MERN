
import React, { useState } from "react";
import { Search, BookOpen, GraduationCap, ArrowRight } from "lucide-react";
import { courses } from "../Hooks/Courses";
import "./Courses.css";

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="courses-page">
      <div className="courses-header">
        <div>
          <h1>My Courses</h1>
          <p>Explore your courses and track your learning progress.</p>
        </div>

        <div className="courses-total">
          <BookOpen size={20} />
          <span>{courses.length} Courses</span>
        </div>
      </div>

      <div className="courses-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search courses or instructors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-card-top">
                <div className="course-icon">
                  <GraduationCap size={26} />
                </div>

                <span className="course-status">Enrolled</span>
              </div>

              <h2>{course.name}</h2>

              <p className="course-teacher">
                Instructor: {course.teacher}
              </p>

              <div className="course-progress-info">
                <span>Course Progress</span>
                <strong>{course.progress}%</strong>
              </div>

              <div className="course-progress-bar">
                <div
                  className="course-progress-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              <div className="course-card-footer">
                <span>{course.progress}% Completed</span>
                <ArrowRight size={19} />
              </div>
            </div>
          ))
        ) : (
          <div className="no-courses">
            <BookOpen size={35} />
            <h3>No courses found</h3>
            <p>Try searching with another course or instructor name.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
