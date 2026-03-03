import React, { useRef } from "react"
import { toast } from "react-toastify"

const UncontrolledFormHandling = () => {
    const usernameref = useRef(null)
    const passwordref = useRef(null)
    const maleref = useRef(null)
    const femaleref = useRef(null)
    const othersref = useRef(null)

    const handleForm=(e) =>{
        e.preventDefault()
        const username=usernameref.current.value
        const password=passwordref.current.value
        const gender =(maleref.current.checked)?"male":(femaleref.current.checked)?"female":
        (othersref.current.checked)?"others":null
        // if(!username){
        //     // alert("all fields are required")
        //        toast.error("All fields are required" ,{position:"top-center"})
        //        setTimeout(()=>{
        //         usernameref.current.style.outline="none"
        //        },2000)
        //         return
        // }
        //  if(!password){
        //        toast.error("password is required" ,{position:"top-center"})
        //         return
        // }
       // console.log("hello");
       console.log(gender);
    //    console.log("username" ,username);
    //    console.log("password" ,password);

       const data={
        username,
        password
       }
    //    localStorage.setItem("details",JSON.stringify(data))
    //    toast.success("Register successful")
    //    usernameref.current.value=""
    //    passwordref.current.value=""
    }
    return(
        <>
        {/* <h1>UncontrolledFormHandling</h1> */}
        <form onSubmit={handleForm}>
            <input type ="text" placeholder="enter your name" ref={usernameref} />

            <br />
            <input type ="password" placeholder="enter your password" ref={passwordref} />

             <br />
             <label htmlFor="male">
                <input type="radio" value="male" id="male" name="gender" ref=
                {maleref}  /> Male
             </label>
             <label htmlFor="female">
                <input type="radio" value="female" id="female" name="gender" ref=
                {femaleref}  /> Female
             </label>
             <label htmlFor="others">
               <input type="radio" value="others" id="others" name="gender" ref=
                {othersref}  /> others
             </label>
             <br />
            <button>Submit</button>
        </form>
        </>
    )
}

export default UncontrolledFormHandling
