import React, { useEffect, useState } from 'react'

const Effect = () => {
    const [name, setname] = useState("Funmi")
    const [number, setnumber] = useState(0)
    useEffect(() => {
     console.log("use effect ran");
     
    return(()=>{
        alert("Are you sure you want to leave")
    })
    
    }, [])
    //when there is no dependency array, onload useeffect runs and when any state changes it runs again
    //WHEN there us enpty dp array,onload it runs, when state changes, it won't run 
    //when there is a stae im the dp array, onload it runs, when the state changes, it will run again

  return (
    <div>
        <button onClick={()=>setname("Josh")}><h1>{name}</h1></button>
        <button onClick={()=>setnumber(number+1)}><h1>{number}</h1></button>


    </div>
  )
}

export default Effect