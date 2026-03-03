import React, { useRef } from "react";
import "./userefhook.css"
const UseRefHookTask1 =() =>{

    const themeRef = useRef()
    const changeTheme=()=>{
        themeRef.current.classList.toggle("dark")
    }

    return(
        <div className="homepage demo remo" ref={themeRef} >
           <button onClick={changeTheme}>Theme</button>
            
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Recusandae accusamus, sit maiores quisquam quaerat dolor repellendus nulla, libero voluptates eveniet animi a laboriosam fuga nesciunt placeat eaque consectetur pariatur laborum ratione. Quos, quis corporis necessitatibus cum sapiente debitis eveniet impedit porro facilis beatae ab voluptatem dolore, tempora doloremque aperiam maiores!</p>
        </div>
    )
}

export default UseRefHookTask1