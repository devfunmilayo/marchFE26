import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToStudents, deleteStudent, editStudents } from '../Redux/appSlice'

const StudentsAdd = () => {
  const student = useSelector((state)=>state.students
    )
    const dispatch = useDispatch();
    const [name, setname] = useState("");
    const [isEditing, setisEditing] = useState(false)
    const [currentIndex, setcurrentIndex] = useState(null)

    const editname=(inp, index)=>{
        setisEditing(true)
        setname(inp)
        setcurrentIndex(index)
    }
    return (
      
      <div>
  
        <input type="text" className='w-25' style={{border:"black"}} onChange={(e) => setname((e.target.value))} value={name}/> {" "}
        <button className='bg-red' onClick={isEditing?() => dispatch(editStudents({name, currentIndex})):()=>dispatch(addToStudents(name))}
            
            >{isEditing?"Save":"Submit"}
            </button>
  
        <br />
        <br />
        {
  
          student.map((_, idx)=> {
            return (
             <h1>{idx + 1}.{_} 
             <button onClick={()=>dispatch(deleteStudent(idx))} className='btn btn-danger'>Delete</button> 
            <button onClick={()=>editname(_,idx)} className='btn btn-primary'>Edit</button>
            </h1>
            )
          })
        
        
        }
    
      </div>
    )
}

export default StudentsAdd