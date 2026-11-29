
import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Calendar,
  ChartBar,
  Settings,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Courses", path: "/courses", icon: BookOpen },
    { name: "Assignments", path: "/assignments", icon: ClipboardList },
    { name: "Schedule", path: "/schedule", icon: Calendar },
    { name: "Progress", path: "/progress", icon: ChartBar },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside
      className="sidebar"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        width: "250px",
        minWidth: "250px",
        background: "white",
        padding: "30px 18px",
        minHeight: "calc(100vh - 75px)",
        borderRight: "1px solid #e5e7eb",
      }}
    >
      <h3 style={{ marginBottom: "25px", color: "#94a3b8" }}>
        LEARNING MENU
      </h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          width: "100%",
        }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: "13px",
                width: "100%",
                padding: "14px 15px",
                borderRadius: "9px",
                textDecoration: "none",
                fontSize: "15px",
                color: isActive ? "white" : "#64748b",
                background: isActive ? "#4f46e5" : "white",
              })}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
