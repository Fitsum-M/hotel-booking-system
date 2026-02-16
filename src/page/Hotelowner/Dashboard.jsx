import React from 'react'

const DashBoard = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Total Rooms</p>
          <h2 className="text-3xl font-bold">12</h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Booked Rooms</p>
          <h2 className="text-3xl font-bold">7</h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Available Rooms</p>
          <h2 className="text-3xl font-bold">5</h2>
        </div>
      </div>
    </div>
  )
}

export default DashBoard
