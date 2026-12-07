
import React, { useState } from "react";
import {
  CalendarDays,
  Clock,
  BookOpen,
  User,
  MapPin
} from "lucide-react";

import "./Schedule.css";

const scheduleData = [
  {
    id: 1,
    day: "Monday",
    subject: "Web Development",
    teacher: "Athira",
    time: "09:00 AM - 10:00 AM",
    room: "Room 101",
    type: "Technical"
  },
  {
    id: 2,
    day: "Monday",
    subject: "Database Management",
    teacher: "Saranya",
    time: "11:00 AM - 12:00 PM",
    room: "Room 102",
    type: "Technical"
  },
  {
    id: 3,
    day: "Tuesday",
    subject: "Java Programming",
    teacher: "Swasthi",
    time: "10:00 AM - 11:00 AM",
    room: "Lab 201",
    type: "Practical"
  },
  {
    id: 4,
    day: "Wednesday",
    subject: "Python Programming",
    teacher: "Smriti",
    time: "09:00 AM - 10:00 AM",
    room: "Lab 202",
    type: "Practical"
  },
  {
    id: 5,
    day: "Thursday",
    subject: "Web Development",
    teacher: "Athira",
    time: "11:00 AM - 12:00 PM",
    room: "Room 101",
    type: "Technical"
  },
  {
    id: 6,
    day: "Friday",
    subject: "Database Management",
    teacher: "Saranya",
    time: "10:00 AM - 11:00 AM",
    room: "Room 102",
    type: "Technical"
  }
];

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday"
];

const Schedule = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const filteredSchedule = scheduleData.filter(
    (item) => item.day === selectedDay
  );

  return (
    <div className="schedule-page">
      <div className="schedule-header">
        <div>
          <h1>Class Schedule</h1>
          <p>Manage your weekly classes and learning timetable.</p>
        </div>

        <div className="schedule-header-icon">
          <CalendarDays size={22} />
          <span>Weekly Timetable</span>
        </div>
      </div>

      <div className="schedule-summary">
        <div className="schedule-summary-card">
          <CalendarDays size={25} />
          <div>
            <h3>5</h3>
            <p>Study Days</p>
          </div>
        </div>

        <div className="schedule-summary-card">
          <BookOpen size={25} />
          <div>
            <h3>{scheduleData.length}</h3>
            <p>Total Classes</p>
          </div>
        </div>

        <div className="schedule-summary-card">
          <Clock size={25} />
          <div>
            <h3>1 Hour</h3>
            <p>Class Duration</p>
          </div>
        </div>
      </div>

      <div className="schedule-content">
        <div className="schedule-days">
          <h2>Select Day</h2>

          <div className="day-buttons">
            {days.map((day) => (
              <button
                key={day}
                className={selectedDay === day ? "active-day" : ""}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="schedule-list">
          <div className="schedule-list-header">
            <div>
              <h2>{selectedDay}</h2>
              <p>Your scheduled classes</p>
            </div>

            <span>{filteredSchedule.length} Classes</span>
          </div>

          {filteredSchedule.length > 0 ? (
            filteredSchedule.map((item) => (
              <div className="schedule-class-card" key={item.id}>
                <div className="schedule-time">
                  <Clock size={18} />
                  <span>{item.time}</span>
                </div>

                <div className="schedule-class-details">
                  <h3>{item.subject}</h3>

                  <p>
                    <User size={15} />
                    {item.teacher}
                  </p>

                  <p>
                    <MapPin size={15} />
                    {item.room}
                  </p>
                </div>

                <span
                  className={`class-type ${
                    item.type === "Practical"
                      ? "practical-type"
                      : "technical-type"
                  }`}
                >
                  {item.type}
                </span>
              </div>
            ))
          ) : (
            <div className="no-classes">
              <CalendarDays size={35} />
              <h3>No classes scheduled</h3>
              <p>Enjoy your free day!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
