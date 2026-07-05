import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import api from "../api/axios";


function SignUp() {


  const navigate = useNavigate();


  const [formData, setFormData] = useState(
    {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    }
  );



  function handleChange(event) {

    setFormData(
      {
        ...formData,

        [event.target.name]:
          event.target.value,
      }
    );

  }



  async function handleSubmit(event) {

    event.preventDefault();


    if (
      formData.password !==
      formData.confirmPassword
    ) {

      alert(
        "Passwords do not match"
      );

      return;

    }



    try {


      await api.post(
        "/auth/signup",
        {
          fullName: formData.fullName,
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }
      );


      navigate("/");


    } catch (error) {


      alert(
        error.response.data.message
      );


    }

  }



  return (

    <div className="theme-card">


      <h1>
        Sign Up
      </h1>



      <form onSubmit={handleSubmit}>


        <input
          className="theme-input"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />


        <input
          className="theme-input"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />


        <input
          className="theme-input"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />


        <input
          className="theme-input"
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />


        <input
          className="theme-input"
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />


        <button
          className="theme-btn"
          type="submit"
        >

          Create Account

        </button>


      </form>



      <p>

        Already have account?

        <Link to="/">
          {" "}Login
        </Link>

      </p>


    </div>

  );

}


export default SignUp;