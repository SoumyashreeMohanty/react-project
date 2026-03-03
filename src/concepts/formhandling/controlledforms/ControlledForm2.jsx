import React, { useState } from 'react'


export const ControlledForm2 = () => {

     const[formData,setformData] = useState({
              username:"",
              email:"",
              password:"",
              course:""
        })

    const {username,email,password,course} = formData
    
    
    const handleInput=(e) =>{
            const {name,value} = e.target
            setformData({...formData,[name]:value})
        }
    
    const handleForm=(e)=>{
        e.preventDefault()
        console.log(formData)
        setformData({
            username:'',
            email:'',
            password:'',
            course:'',
        })
    }

  return (
    <div>

        <form onSubmit={handleForm}>
            <div>
                <input type='text' placeholder='your name' name='username' value={username} onChange={handleInput}/>
            </div>
            <div>
               <input type='email' placeholder='your email' name='email' value={email} onChange={handleInput}/>
            </div>
            <div>
               <input type='passsword' placeholder='your password' name='password' value={password} onChange={handleInput}/>
            </div>
            <div>
                <label htmlFor=''>Course</label>
                <select name='course' onChange={handleInput}>
                <option value="" selected={!course?true:false}></option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="MCA">MCA</option>
                <option value="M.Tech">M.Tech</option>
             </select>
            </div>
            <button>Submit</button>
        </form>
    </div>
  )
}
