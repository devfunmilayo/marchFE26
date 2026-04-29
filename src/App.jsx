
// import React, { useState } from 'react'
// import Button from "./Button"; 
// import AddUser from './AddUser';
// import DisplayUser from './DisplayUser';



// //const [first, setfirst] = useState(second)
// function App() {
//   const [number, setnumber] = useState(0)
//   const [name, setname] = useState("Funmi")
//   return (
//     <div>
//       <button className='btn-btn-primary' onClick={()=>setnumber(number+1)}>
//           <h1>{number}</h1>
//          </button>

//          <button className="btn-btn-sucess" onClick={()=>setname("Mercy")}><h1>{name}</h1></button>
//             </div>
  // )
// }

//how to display, edit and delete 
// const App = () => {
//   const [allUsers, setallUsers]= useState([]);  
//   const [editIndex, setEditIndex] = useState(null)
//   const [editData, setEditData] = useState({ firstname: "", lastname: "", email: "", password: "" })

//   const submitUser = (user) => {
//     // let user = { firstname, lastname, email, password }
//     let newUsers = [...allUsers, user]
//     setallUsers(newUsers)
//   }

//   //delete user
// const deleteUser = (index) => {
//   let newUsers = [...allUsers]
//   newUsers.splice(index, 1)
//   setallUsers(newUsers)
// }

// const editUser=(index, user)=> {
//   let newUsers = [...allUsers]
//   newUsers.splice(index, 1, user)
//   setallUsers(newUsers)
//   //MY OWN
//    setEditIndex(null)
//    console.log(user);
   
// }
// //MY OWN
// const openEdit = (index) => {
//   setEditIndex(index)
//   setEditData(allUsers[index]) 
// }

// const shoutMe=()=> {
//   alert("shouting...")
// }

// // console.log(dkdkdk)

//   return (
//     <div>
//     <AddUser submitUser={submitUser}/>

     
  
// <DisplayUser 
//   allUsers={allUsers}
//   deleteUser={deleteUser}
//   editUser={editUser}
//   openEdit={openEdit}     
//   editIndex={editIndex}   
//   editData={editData}     
//   setEditData={setEditData} 
//   setEditIndex={setEditIndex} 
// />

//      <Button title= "stop" color= "btn-danger" func={shoutMe}/>
//        <Button title= "Click" color= "btn-warning"/>
//         <Button title= "Continue" color= "btn-success"/>
//     </div>

  
//   )
// }
// // ASSIGNMENT
// // let convProd = JSON.stringify(newUsers);
// // localStorage.setItem

// export default App
import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Home from './Pages/Home';
import Contacts from './Pages/Contact';
import About from './Pages/About';
import Notfound from './Pages/Notfound';
import Profile from './Pages/Profile';
import Effect from './Pages/Effect';
import Navbar from './Navbar';
import FetchProd from './Pages/FetchProd';
import Productdetail from './Pages/Productdetail';
import { Formik } from 'formik';
import Formikk from './Pages/Formikk';
import StudentsAdd from './Pages/StudentsAdd';
import Login from './Pages/Login';
import Registered from './Pages/registered';
import AuthGuard from './auth/AuthGuard';
import Cookies from 'universal-cookie';



const App = () => {
  const cookies = new Cookies()
  const isAuth = cookies.get("token")
  return (
    <>
      { <Navbar /> }
      <Routes>
         <Route path="/Login" element={<Login />} />
         <Route path="/registered" element={<Registered />} />
        <Route element={<AuthGuard isAuth={isAuth}/>}>
          <Route index element={<Home />} />
        <Route path="/sp-contacts" element={<Contacts />} />
        
        {/* Programmatic redirection */}
        <Route path="/contacts" element={<Navigate to="/sp-contacts" />} />
        
        {/* Fixed typo: "elememt" to "element" */}
        <Route path="/about" element={<About />} />
        
        {/* Dynamic route */}
        <Route path="/profile" element={<Profile />} />
        <Route path='/effect' element={<Effect/>}/>
        <Route path='/fetch' element={<FetchProd/>}/>
        <Route path="/product/:id" element={<Productdetail />} />
        <Route path="/formikk" element={<Formikk />} />
        <Route path="/StudentsAdd" element={<StudentsAdd />} />
        
          

        </Route>
        {/* Wildcard routing */}
        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
};
//login landing, register
export default App;
