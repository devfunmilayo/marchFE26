import React, { useState } from 'react'


const DisplayUser = ({ allUsers, deleteUser, editUser, openEdit, editIndex, editData, setEditData, setEditIndex  }) => {
     const [firstname, setfirstname] = useState("")
          const [lastname, setlastname] = useState("")
          const [email, setemail] = useState("")
          const [password, setpassword] = useState("")
        
        const [currentIndex, setcurrentIndex] = useState(null)
        
  return (
    <div>
<div>
        {allUsers.map((user, index) => (
  <div key={index} className="bg-white shadow-md rounded-lg p-4 m-4 w-72">

    {editIndex === index ? (
      
      <div>
        <input value={editData.firstname}
          onChange={(e) => setEditData({ ...editData, firstname: e.target.value })}
          className="w-full border rounded-lg px-3 py-1 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <input value={editData.lastname}
          onChange={(e) => setEditData({ ...editData, lastname: e.target.value })}
          className="w-full border rounded-lg px-3 py-1 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <input value={editData.email}
          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
          className="w-full border rounded-lg px-3 py-1 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <input value={editData.password}
          onChange={(e) => setEditData({ ...editData, password: e.target.value })}
          className="w-full border rounded-lg px-3 py-1 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <div className="flex gap-2">
          <button onClick={() => editUser(index, editData)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Save</button>
          <button onClick={() => setEditIndex(null)}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
        </div>
      </div>
    ) : (
      // ✅ DISPLAY MODE
      <div>
        <h5 className="text-xl font-bold mb-2">{user.firstname} {user.lastname}</h5>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-gray-600">{user.password}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => openEdit(index)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Edit</button>
          <button onClick={() => deleteUser(index)}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Delete</button>

        </div>
      </div>
    )}

  </div>
))}
    </div>
    </div>
  )
}

export default DisplayUser