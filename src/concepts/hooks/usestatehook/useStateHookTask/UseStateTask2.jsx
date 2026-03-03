import React, { useState } from "react"


const UseStateTask2 = () =>{
    const[userData,setUserData] = useState({
        username:"sundari",
        age:22,
        email:"sundari@gmail.com",
        phone:123456789,
        gender:"female",
        loc:"BBSR",
        b_group:"B+"
    })

    const {username,age,email,phone,gender,loc,b_group} = userData

    const updateName =() =>{
        const newvalue =prompt("enter your name")
    setUserData({...userData,username:newvalue})
    }

    const updateage =() =>{
        const newAge =Number(prompt("enter your age"))
    setUserData({...userData,age:newAge})
    }

    
    return(
        <div>

        </div>
    )

}