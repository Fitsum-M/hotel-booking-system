import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `block px-6 py-3 rounded ${
      isActive ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'
    }`

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white shadow-lg pt-20">
      <nav className="space-y-2">
        <NavLink to="dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="list-rooms" className={linkClass}>
          List Rooms
        </NavLink>

        <NavLink to="add-room" className={linkClass}>
          Add Room
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
