import { useState } from "react";

import SearchBar from "../components/SearchBar";
import InterviewCard from "../components/InterviewCard";

import { useInterview } from "../context/InterviewContext";


function History() {

  const {
    interviews,
    deleteInterview,
  } = useInterview();


  const [search, setSearch] = useState("");


  const filteredInterviews =
    interviews.filter(
      (interview) =>

        (
          interview.status === "Completed" ||
          interview.status === "Missed"
        )

        &&

        (
          interview.company
            .toLowerCase()
            .includes(search.toLowerCase())

          ||

          interview.role
            .toLowerCase()
            .includes(search.toLowerCase())
        )
    );


  return (

    <>

      <h1>History</h1>


      <SearchBar
        search={search}
        setSearch={setSearch}
      />


      <hr />


      {
        filteredInterviews.map(
          (interview) => (

            <InterviewCard
              key={interview.id}
              interview={interview}
              onDelete={deleteInterview}
            />

          )
        )
      }


    </>

  );

}


export default History;