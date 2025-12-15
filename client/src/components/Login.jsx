import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";
import { inputBase, iconClass } from "../assets/assets/dummydata";
import { Link } from "react-router-dom";

const Login = ({ onLoginSuccess, onClose }) => {
  const [showToast, setShowToast] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem("loginData");
    if (stored) setFormData(JSON.parse(stored));
  }, []);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      // server expects email & password — allow user to provide email in the username field
      const payload = { email: formData.username, password: formData.password };
      const res = await axios.post(
        "http://localhost:8000/api/user/login",
        payload
      );

      if (res.data?.success) {
        const token = res.data.token;
        if (token) {
          localStorage.setItem("token", token);
        }

        // Persist basic user info so other pages (orders) can perform
        // public lookups by email when needed.
        if (res.data.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }

        // optionally persist login form values if user requested
        formData.rememberMe
          ? localStorage.setItem("loginData", JSON.stringify(formData))
          : localStorage.removeItem("loginData");

        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
        onLoginSuccess(res.data.user || null);
      } else {
        // show server message
        alert(res.data?.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message || err);
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Login failed. Check console for details.";
      alert(errorMsg);
    }
  };

  const handleChange = ({ target: { name, value, type, checked } }) => {
    setFormData((prew) => ({
      ...prew,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleShowPassword = () => {
    setShowPassword((prew) => !prew);
  };
  return (
    <div className="space-y-6 relative">
      <div
        className={`fixed top-4 right-4 z-50 transition-all duration-300 ${showToast ? "transition-y-0 opacity-100" : "-translate-y-20 opacity-0"}`}
      >
        <div className="bg-green-600 text-white px-4 py-3 rounded-md shadow-lg flex items-center gap-2 text-sm">
          <FaCheckCircle className="flex-shrink-0" />
          <span>Login Seccessfull</span>
        </div>
      </div>

      <form onSubmit={onSubmitHandler} className="space-y-6">
        <div className="relative">
          <FaUser className={iconClass} />
          <input
            type="text"
            name="username"
            placeholder="Email or username"
            value={formData.username}
            onChange={handleChange}
            className={`${inputBase}  pl-10 pr-4 py-3`}
          />
        </div>

        <div className="relative">
          <FaLock className={iconClass} />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className={`${inputBase}  pl-10 pr-4 py-3`}
          />
          <button
            type="button"
            onClick={toggleShowPassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-400"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <div className="flex items-center">
          <label className="flex items-center">
            <input
              type="checkbox "
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="form-checkbox h-5 w-5 text-amber-600 bg-[#2d1b0e] border-amber-400 rounded focus:ring-amber-600"
            />
            <span className="ml-2 text-amber-100">Remember me</span>
          </label>
        </div>
        <button className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-[#2d1b0e] font-bold rounded-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform">
          Sign In
        </button>
      </form>

      <div className="text-center">
        <Link
          to="/signup"
          onClick={onClose}
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-600 transition-colors"
        >
          <FaUserPlus /> Create New Account
        </Link>
      </div>
    </div>
  );
};

export default Login;
