import React, { useState } from "react"
import Table from "./Table"
import { Atom } from "react-loading-indicators"



const UseStateTask3 = () => {
     const [userData,setUserData]=useState([])
        const[loading,setloading]=useState(false)
        const fdata=async ()=>{
          setloading(true)
           try{
           const data= await fetch("https://api.github.com/users")
            const res=await data.json()
            setTimeout(()=>{
               setUserData(res)
               setloading(false)
            },2000)
            
           }catch (error){
            console.log(error)
           
           }
        }
         const deleteUser=(id)=>{
      const filterUsers=userData.filter((ele)=>ele.id !==id)
      setUserData(filterUsers)
    }
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
      <button onClick={fdata}>Fetch Data</button>
    </div>
      <div>{ loading? <div className="load">
           <Atom color="#cc4231" size="large" text="loading..." textColor="#NaNNaNNaN" />
        </div>: <Table userData={userData} deleteUser={deleteUser}/>
         }</div>
     
    </div>
  )
}

export default UseStateTask3