import React, { useState } from "react";
import './InputField.css';
import {AiFillEye, AiFillEyeInvisible} from "react-icons/ai";

export const InputField = ({ label, type, name, value, onChange, error, placeholder, pageType }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }


  return (
    <div className="input-block forsign-up">
      <label className={`block font-medium input-label ${isFocused ? "focused" : ""} ${error ? "error-label" : ""}`}>{label}</label>
      {/* <div className="input-field"> */}
      <input
        type={type === "password" ? (showPassword ? "text" : "password") : type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`w-full p-2 input-field ${isFocused ? "focused" : ""}
        ${pageType==="signup" && isFocused ? "signup-focused-input" : ""}
         ${error ? "error-input" : ""}`}
        autoComplete="off"
        placeholder={placeholder}
      />

      {type === "password" && (
          <span
            className={`password-toggle-icon ${
              pageType === "login" ? "login-icon" : "signup-icon"
            }`}
             onClick={togglePasswordVisibility}>

          {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
        </span>
      )} 

      {error && <p className="error-name">{error}</p>}
      {/* </div> */}
    </div>
  );
};

