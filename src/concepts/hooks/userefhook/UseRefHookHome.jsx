import React, { useRef, useState } from "react"

const UseRefHookHome = () => {
    // const [text,setText] =useState("sundari")
    // console.log("hii");
    const nameRef = useRef()
    // console.log(nameRef);

    const UpdateText=()=>{
        nameRef.current.innerText="Leela"
    }
    console.log("hii");

    return(
     <div>
        {/* UseRefHookHome */}
        {/* <h1>{text}</h1>
        <button  onClick={()=>setText("Leela")}>Update Name</button> */}

        <h1 ref={nameRef}>Sundari</h1>
        <button onClick={UpdateText}>Update name</button>
    </div>
    )
}

export default UseRefHookHome