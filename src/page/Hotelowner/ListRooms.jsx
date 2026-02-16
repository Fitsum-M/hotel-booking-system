import React from 'react'

const ListRooms = () => {
  const rooms = [
    { id: 1, name: 'Deluxe Room', price: 120, status: 'Available' },
    { id: 2, name: 'Standard Room', price: 80, status: 'Booked' },
    { id: 3, name: 'Suite Room', price: 200, status: 'Available' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">List Rooms</h1>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Room Name</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map(room => (
              <tr key={room.id} className="border-t">
                <td className="p-3">{room.name}</td>
                <td className="p-3">${room.price}</td>
                <td
                  className={`p-3 font-medium ${
                    room.status === 'Available'
                      ? 'text-green-600'
                      : 'text-red-500'
                  }`}
                >
                  {room.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListRooms
