import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import api from "../api/axios";


function SignIn() {


  const navigate = useNavigate();


  const [formData, setFormData] = useState(
    {
      email: "",
      password: "",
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


    try {


      const response = await api.post(
        "/auth/login",
        formData
      );


      localStorage.setItem(
        "token",
        response.data.token
      );


      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );


      navigate("/home");


    } catch (error) {


      alert(
        error.response.data.message
      );


    }

  }



  return (

    <div className="theme-card">


      <h1>
        Sign In
      </h1>



      <form onSubmit={handleSubmit}>


        <input

          className="theme-input"

          type="email"

          name="email"

          placeholder="Email"

          value={formData.email}

          onChange={handleChange}

          required

        />



        <input

          className="theme-input"

          type="password"

          name="password"

          placeholder="Password"

          value={formData.password}

          onChange={handleChange}

          required

        />



        <button
          className="theme-btn"
          type="submit"
        >

          Login

        </button>


      </form>



      <p>

        No account?

        <Link to="/signup">
          {" "}Sign Up
        </Link>

      </p>


    </div>

  );

}


export default SignIn;