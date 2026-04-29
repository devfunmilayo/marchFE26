import React, { useState } from 'react'



const AddUser = ({submitUser}) => {
    const [firstname, setfirstname] = useState("")
      const [lastname, setlastname] = useState("")
      const [email, setemail] = useState("")
      const [password, setpassword] = useState("")
  return (
    <div>  
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
  <h2 className="text-2xl font-bold mb-6 text-gray-700">Add User</h2>
    <form action="">
  <input
    type="text"
    onChange={(e) => setfirstname(e.target.value)}
    placeholder="First Name" 
    className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
  />
  <input
    type="text"
    onChange={(e) => setlastname(e.target.value)}
    placeholder="Last Name" 
    className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
  />
  <input
    type="email"
    onChange={(e) => setemail(e.target.value)}
    placeholder="Email" 
    className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
  />
  <input
    type="password"
    onChange={(e) => setpassword(e.target.value)}
    placeholder="Password" 
    className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
  />
  </form></div>
  <button
    onClick={()=>submitUser({firstname, lastname, email, password})}
    className="w-20 bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-200">
    Submit
  </button>
  </div>
  )
}

export default AddUser