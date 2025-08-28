import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {InputField} from "./InputField";
import './Login.css';

export const Login = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};

    if (!/^[a-zA-Z0-9!@#$%^&*]+$/.test(values.username)) {
      tempErrors.username = "Username must be alpha numeric Only!.";
    }

    if (!/^[a-zA-Z0-9!@#$%^&*]+$/.test(values.password)) {
      tempErrors.password = "Password must be alpha numeric Only!.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
        alert("Login Successful!");
    //    navigate("/signup");
    setValues({username: "", password: ""})
    setErrors({})
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="login-form">
        <div className="heading">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <p>Sign in to Continue</p>
        </div>

        <InputField
        className="input-field-login"
          label="User Name"
          type="text"
          name="username"
          value={values.username}
          onChange={handleChange}
          error={errors.username}
          placeholder="Enter your username"
        />

        <InputField
        className="input-field"
          label="Password"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Enter your password"
          pageType="login"
        />

        <button className="button-login">
          Login
        </button>

        <span className="text-center">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500">Sign Up</Link>
        </span>
      </form>
    </div>
  );
};

