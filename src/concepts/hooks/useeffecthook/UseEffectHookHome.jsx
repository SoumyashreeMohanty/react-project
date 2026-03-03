import React, { useEffect, useState } from 'react'

const UseEffectHookHome = () => {
     const[count,setCount] = useState(0)
    //  console.log("hello");
    const[val,setVal] =useState(0)
    const fData=()=>{
        console.log("fData function");
    }
    
    //Empty dependency
    // useEffect(()=>{
    //     fData()
    // },[])
      
    // with dependency
    // useEffect(()=>{
    //     fData()
    // },[count,val])

    //without dependency
    useEffect(()=>{
        fData
    })

  return (
    <div>
        <h1>UseEffectHookHome</h1>
        <h2>{count}</h2>
        <p>{val}</p>
        <button onClick={()=>setCount(count+1)}>Update</button>
        <button onClick={()=>setVal(val+1)}>Update val</button>
    </div>
  )
}

export default UseEffectHookHome
