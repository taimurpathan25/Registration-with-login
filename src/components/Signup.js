import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InputField } from "./InputField";
import "./SignUp.css";

export const Signup = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};

    if (!/^[A-Za-z ]+$/.test(values.name)) {
      tempErrors.name = "Name should only contain alphabets.";
    }

    if (!/^[a-zA-Z0-9!@#$%^&*]+$/.test(values.username)) {
      tempErrors.username =
        "Username must be alphanumeric with special characters.";
    }

    if (!/^[a-zA-Z0-9!@#$%^&*]+$/.test(values.password)) {
      tempErrors.password =
        "Password must be alphanumeric with special characters.";
    }

    if (values.username === values.password) {
      tempErrors.password = "Username and Password cannot be the same.";
    }

    if (values.password !== values.confirm) {
      tempErrors.confirm = "Passwords do not match.";
    }

    if (!/^[\w.%+-]+@gmail\.com$/.test(values.email)) {
      tempErrors.email =
        "Enter a valid Google email (must end with @gmail.com).";
    }

    if (!/^\+\d{1,3}\d{10}$/.test(values.phone)) {
      tempErrors.phone =
        "Phone must include country code.";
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
      alert("Sign Up Successful!");
      navigate("/"); // Redirect to login
    }
  };

  return (
    <div className="signup-page flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="form-signup">
        <h2 className="sign-up">Create New Account</h2>

        <div className="form-grid">
          <InputField
            // label="Name"
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Name"
            pageType="signup"
            className="input-field-signup"
          />
          <InputField
            // label="User Name"
            type="text"
            name="username"
            value={values.username}
            onChange={handleChange}
            error={errors.username}
            placeholder="Username"
            pageType="signup"
            className="input-field-signup"
          />
          <InputField
            // label="Email"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="Email"
            pageType="signup"
            className="input-field-signup"
          />
          <InputField
            // label="Phone"
            type="text"
            name="phone"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="Phone No."
            pageType="signup"
            className="input-field-signup"
          />
          <InputField
            // label="Password"
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="Password"
            pageType="signup"
            className="input-field-signup"
          />
          <InputField
            // label="Confirm Password"
            type="password"
            name="confirm"
            value={values.confirm}
            onChange={handleChange}
            error={errors.confirm}
            placeholder="Confirm Password"
            pageType="signup"
            className="input-field-signup"
          />
        </div>
        <button className="signup-btn">Sign Up</button>
      </form>
    </div>
  );
};
