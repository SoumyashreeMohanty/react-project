import React, { useState } from "react"
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaHeartCrack } from "react-icons/fa6";

const UseStateTask1 =() =>{
    const[proposal,Setproposal] = useState(<FaRegHeart/>)

    const acceptProposal =() =>{
        Setproposal(<FaHeart fill="red"/>)
    }

    const rejectProposal =() =>{
        Setproposal(<FaHeartCrack fill='red'/>)
    }
   
    const reset=() =>{
        Setproposal(<FaRegHeart/>)
    }

return(
        <div className="mainbox">

        <div className="box"> 
            {
                proposal
            }
            {/* {
              proposal===null?<FaRegHeart />:(proposal===true)?<FaHeart fill="red"/>:<FaHeartCrack fill='red'/>

            } */}
            <div className="btn">
                <button onClick={acceptProposal}>Accept 😍</button>
                <button onClick={rejectProposal}>Reject 😫😭😞</button>
                <button onClick={reset}>Change your mind 😉</button>

            </div>
        </div>
        </div>
    )
}

export default  UseStateTask1