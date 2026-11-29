
import React from "react";

const schedule = [
  { id: 1, day: "Monday", time: "9:00 AM - 10:00 AM", subject: "Web Development" },
  { id: 2, day: "Tuesday", time: "10:00 AM - 11:00 AM", subject: "Database Management" },
  { id: 3, day: "Wednesday", time: "11:00 AM - 12:00 PM", subject: "Java Programming" },
  { id: 4, day: "Thursday", time: "9:00 AM - 10:00 AM", subject: "Python Programming" },
  { id: 5, day: "Friday", time: "10:00 AM - 11:00 AM", subject: "React Development" },
];

function Schedule() {
  return (
    <div>
      <h1>Class Schedule</h1>
      <p>Your weekly learning timetable.</p>

      <div className="details-grid">
        {schedule.map((item) => (
          <div className="detail-card" key={item.id}>
            <h3>{item.day}</h3>
            <p>{item.time}</p>
            <p>{item.subject}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;
