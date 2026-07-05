import {
  useState,
  useEffect,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { useInterview } from "../context/InterviewContext";


function Update() {


  const navigate = useNavigate();

  const { id } = useParams();


  const {
    interviews,
    addInterview,
    updateInterview,
  } = useInterview();



  const [formData, setFormData] = useState(
    {
      company: "",
      role: "",
      date: "",
      time: "",
      round: "",
      mode: "",
      status: "Upcoming",
    }
  );



  useEffect(
    () => {

      if (id) {

        const selectedInterview =
          interviews.find(
            (item) => item.id === id
          );


        if (selectedInterview) {

          setFormData(
            selectedInterview
          );

        }

      }

    },
    [id, interviews]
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


    if (id) {

      await updateInterview(
        id,
        formData
      );

      alert("Interview updated");


    } else {


      await addInterview(
        formData
      );

      alert("Interview added");

    }


    navigate("/dashboard");

  }




  return (

  <>


    <h1>
      {id ? "Update Interview" : "Add Interview"}
    </h1>



    <form
      className="theme-card"
      onSubmit={handleSubmit}
    >


      <input
        className="theme-input"
        name="company"
        placeholder="Company"
        value={formData.company}
        onChange={handleChange}
        required
      />



      <input
        className="theme-input"
        name="role"
        placeholder="Role"
        value={formData.role}
        onChange={handleChange}
        required
      />



      <input
        className="theme-input"
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />



      <input
        className="theme-input"
        type="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        required
      />



      <input
        className="theme-input"
        name="round"
        placeholder="Round"
        value={formData.round}
        onChange={handleChange}
        required
      />



      <select
        className="theme-input"
        name="mode"
        value={formData.mode}
        onChange={handleChange}
      >

        <option value="">
          Select Mode
        </option>

        <option>
          Online
        </option>

        <option>
          Offline
        </option>

      </select>



      <select
        className="theme-input"
        name="status"
        value={formData.status}
        onChange={handleChange}
      >

        <option>
          Upcoming
        </option>

        <option>
          Completed
        </option>

        <option>
          Missed
        </option>


      </select>




      <button
        className="theme-btn"
        type="submit"
      >

        {id ? "Update" : "Add"}

      </button>


    </form>


  </>

);
}


export default Update;