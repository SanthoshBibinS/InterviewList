import StatCard from "../components/StatCard";

import { useInterview } from "../context/InterviewContext";


function Dashboard() {


  const { interviews } = useInterview();


  const totalInterviews =
    interviews.length;


  const upcomingInterviews =
    interviews.filter(
      (item) =>
        item.status === "Upcoming"
    ).length;


  const completedInterviews =
    interviews.filter(
      (item) =>
        item.status === "Completed"
    ).length;


  const missedInterviews =
    interviews.filter(
      (item) =>
        item.status === "Missed"
    ).length;



  return (

    <>


      <h1>
        Dashboard
      </h1>



      <section>


        <StatCard

          title="Total Interviews"

          value={totalInterviews}

        />


        <StatCard

          title="Upcoming"

          value={upcomingInterviews}

        />


        <StatCard

          title="Completed"

          value={completedInterviews}

        />


        <StatCard

          title="Missed"

          value={missedInterviews}

        />


      </section>




      <section className="theme-card">


        <h2>
          Recent Interviews
        </h2>


        {
          interviews.length === 0
          ?
          (
            <p>
              No interviews available
            </p>
          )
          :
          (
            <ul>

              {
                interviews.map(
                  (item) => (

                    <li key={item.id}>

                      {item.company}
                      {" - "}
                      {item.role}

                    </li>

                  )
                )
              }

            </ul>
          )
        }


      </section>


    </>

  );

}


export default Dashboard;