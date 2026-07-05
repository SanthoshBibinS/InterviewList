import InterviewCard from "../components/InterviewCard";

import { useInterview } from "../context/InterviewContext";


function Upcoming() {

  const {
    interviews,
    deleteInterview,
  } = useInterview();


  const upcomingInterviews =
    interviews.filter(
      (interview) =>
        interview.status === "Upcoming"
    );


  return (

    <>

      <h1>Upcoming Interviews</h1>

      <hr />


      {
        upcomingInterviews.length === 0
        ?
        (
          <p>No upcoming interviews.</p>
        )
        :
        (
          upcomingInterviews.map(
            (interview) => (

              <InterviewCard
                key={interview.id}
                interview={interview}
                onDelete={deleteInterview}
              />

            )
          )
        )
      }

    </>

  );

}


export default Upcoming;