import React, { useState } from 'react'

const AddRoom = () => {
  const [room, setRoom] = useState({
    name: '',
    price: '',
    description: '',
  })

  const handleChange = e => {
    setRoom({ ...room, [e.target.name]: e.target.value })
  }

  const handleSubmit = e => {
    e.preventDefault()
    console.log('Room Added:', room)
    alert('Room added successfully!')
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Add Room</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow max-w-lg"
      >
        <div className="mb-4">
          <label className="block mb-1">Room Name</label>
          <input
            type="text"
            name="name"
            value={room.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Price ($)</label>
          <input
            type="number"
            name="price"
            value={room.price}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Description</label>
          <textarea
            name="description"
            value={room.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
          />
        </div>

        <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
          Add Room
        </button>
      </form>
    </div>
  )
}

export default AddRoom
