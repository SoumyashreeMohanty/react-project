import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [passwordicon, setPasswordIcon] = useState(false);

  const togglepassword = () => {
    setPasswordIcon(!passwordicon);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // renamed function
  const handleForm = (e) => {
    e.preventDefault();

    localStorage.setItem("jwt_token", JSON.stringify("eerfdg45677755"));

    console.log(formData);

    toast.success("Login Successful");

    navigate("/dashboard");
  };

  return (
    <div className="h-[89vh] flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleForm}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-black px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Password */}
        <div className="mb-6 relative">
          <label className="block mb-1 text-gray-600">Password</label>

          <input type={passwordicon ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-black px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <span
            onClick={togglepassword}
            className="absolute right-4 top-10 cursor-pointer"
          >
            {passwordicon ? <FiEyeOff size={20} /> : <FiEye size={20} />}
          </span>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Login
        </button>

        {/* Register */}
        <p className="text-center text-sm mt-6 text-gray-600">
          Don't have an account?{" "}
          <span className="text-blue-500 hover:underline cursor-pointer">
            <Link to="/register">Sign up</Link>
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;