// import React, { useState } from "react"
// import "./loginpage.css"
// const   LoginPage= () => {
//     const Login =() =>{
//         const[formData,setFormData] = useState({username:"",password:""})

//         const handleForm =(e) =>{
//             setFormData()
//         }
//     }
//     return(
//         <div className="login-container" >
//         <div className="login-card">
//         <div className="login-left">
//         <div className="login-right">

//         </div>
//         </div>
//         </div>
//         </div>
//     )
// }

// export default LoginPage

import React, { useState } from 'react';
import './loginpage.css';
import { FcGoogle } from "react-icons/fc";
import { FaUser} from 'react-icons/fa';
import { FaLock } from 'react-icons/fa';
import {  FaFacebook } from 'react-icons/fa';


const LoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Logging in with:', formData);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Left Side: Form */}
        <div className="login-left">
          <h1>LOGIN</h1>
          <p>How to I get started lorem ipsum dolor sit?</p>
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <FaUser className="icon" />
              <input 
                type="text" 
                name="username" 
                placeholder="Username" 
                onChange={handleChange} 
              />
            </div>
            
            <div className="input-group">
              <FaLock className="icon" />
              <input 
                type="password" 
                name="password" 
                placeholder="Password" 
                onChange={handleChange} 
              />
            </div>

            <button type="submit" className="login-btn">Login Now</button>
          </form>

          <div className="divider">Login with Others</div>
          
          <div className="social-login">
            <button className="social-btn google">
              <FcGoogle />Login with Google
            </button>
            <button className="social-btn facebook">
              <FaFacebook /> Login with Facebook
            </button>
          </div>
        </div>

    
        <div className="login-right">
          <div className="illustration-wrapper">
             <img src="src/assets/pic (2).png" alt="Illustration" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;