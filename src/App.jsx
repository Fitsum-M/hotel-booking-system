import React from 'react'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'

import Home from './page/Home'
import AllRooms from './page/AllRooms'
import RoomDetails from './page/RoomDetails'
import MyBookings from './page/MyBookings'

import Layout from './page/Hotelowner/Layout'
import DashBoard from './page/Hotelowner/DashBoard'
import ListRooms from './page/Hotelowner/ListRooms'
import AddRoom from './page/Hotelowner/AddRoom'

const App = () => {
  const location = useLocation()
  const isOwnerPath = location.pathname.startsWith('/owner')

  return (
    <div className="flex flex-col min-h-screen">
      {!isOwnerPath && <NavBar />}

      <main className={`flex-grow ${isOwnerPath ? '' : 'pt-16'}`}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />

          {/* OWNER LAYOUT */}
          <Route path="/owner" element={<Layout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashBoard />} />
            <Route path="list-rooms" element={<ListRooms />} />
            <Route path="add-room" element={<AddRoom />} />
          </Route>
        </Routes>
      </main>

      {!isOwnerPath && <Footer />}
    </div>
  )
}

export default App
