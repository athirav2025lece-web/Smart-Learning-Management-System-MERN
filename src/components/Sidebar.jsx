import React from 'react'
import './Sidebar.css'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Settings,
  GraduationCap
} from 'lucide-react'

const Sidebar = () => {

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'My Courses',
      path: '/courses',
      icon: BookOpen
    },
    {
      name: 'Assignments',
      path: '/assignments',
      icon: ClipboardList
    },
    {
      name: 'Schedule',
      path: '/schedule',
      icon: CalendarDays
    },
    {
      name: 'Progress',
      path: '/progress',
      icon: ChartNoAxesColumnIncreasing
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings
    }
  ]

  return (
    <aside className="sidebar">

      {/* Sidebar Heading */}
      <div className="sidebar-heading">
        <GraduationCap size={20} />
        <span>LEARNING MENU</span>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-menu">

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}

      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">
          <GraduationCap size={22} />
        </div>

        <div>
          <h4>SmartLearning</h4>
          <p>Learn • Grow • Succeed</p>
        </div>
      </div>

    </aside>
  )
}

export default Sidebar