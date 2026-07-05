import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../api/axios";


const InterviewContext = createContext();


export function InterviewProvider({ children }) {

  const [interviews, setInterviews] = useState([]);



  // GET interviews
  async function getInterviews() {

    try {

      const response = await api.get(
        "/interviews/"
      );


      setInterviews(
        response.data
      );


    } catch (error) {

      console.log(error);

    }

  }




  // ADD interview
  async function addInterview(interview) {

    try {

      await api.post(
        "/interviews/add",
        interview
      );


      getInterviews();


    } catch (error) {

      console.log(error);

    }

  }




  // UPDATE interview
  async function updateInterview(id, updatedData) {

    try {

      await api.put(
        `/interviews/${id}`,
        updatedData
      );


      getInterviews();


    } catch (error) {

      console.log(error);

    }

  }




  // DELETE interview
  async function deleteInterview(id) {

    try {

      await api.delete(
        `/interviews/${id}`
      );


      setInterviews(
        interviews.filter(
          (item) => item.id !== id
        )
      );


    } catch (error) {

      console.log(error);

    }

  }



useEffect(
  () => {


    const token = localStorage.getItem(
      "token"
    );


    if (token) {

      getInterviews();

    }


  },
  []
);



  return (

    <InterviewContext.Provider

      value={
        {
          interviews,
          addInterview,
          updateInterview,
          deleteInterview,
        }
      }

    >

      {children}

    </InterviewContext.Provider>

  );

}



export function useInterview() {

  return useContext(
    InterviewContext
  );

}