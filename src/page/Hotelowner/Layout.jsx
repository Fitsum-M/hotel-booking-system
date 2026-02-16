import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import Sidebar from '../../components/Hotelowner/Sidebar'
import OwnerNavbar from '../../components/Hotelowner/Navbar'

const Layout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Right side */}
      <div className="flex-1 ml-64">
        <OwnerNavbar />

        <main className="pt-20 p-8 bg-gray-50 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
