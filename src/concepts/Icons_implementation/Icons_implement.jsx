import React from "react"
import { SiSpacex } from "react-icons/si";
import { GiHamburgerMenu } from "react-icons/gi";
import KAVYA from "../../assets/kavya.jpg"

const Icons_implement= () =>{
    return(
        // <div><icons_implement/></div>
        <div>
        <h1><SiSpacex  size={100}  color='red' fill='green' /></h1>
        <h1>
            <SiSpacex fill='red' />
            <GiHamburgerMenu />


        </h1>
        <img src={KAVYA} alt="" width={200} height={200} />
        </div>
    )
}

export default Icons_implement