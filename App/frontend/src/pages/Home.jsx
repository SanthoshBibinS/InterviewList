import { Link } from "react-router-dom";

import { useInterview } from "../context/InterviewContext";


function Home() {


  const { interviews } = useInterview();



  return (

    <>


      <h1 className="theme-text">
        Home
      </h1>


      <div className="theme-card p-4">


        <h2 className="theme-text">
          Welcome to Interview Tracker
        </h2>


        <p className="theme-muted">
          Manage your interview progress
        </p>


      </div>



      <div className="theme-card p-4">


        <h3 className="theme-text">
          Overview
        </h3>


        <p className="theme-muted">
          Total Interviews : {interviews.length}
        </p>


      </div>



      <div className="theme-card p-4">


        <h3 className="theme-text">
          Quick Actions
        </h3>


        <Link to="/update">

          <button className="theme-btn">
            Add Interview
          </button>

        </Link>


        <Link to="/dashboard">

          <button className="theme-btn">
            Dashboard
          </button>

        </Link>


        <Link to="/upcoming">

          <button className="theme-btn">
            Upcoming
          </button>

        </Link>


        <Link to="/history">

          <button className="theme-btn">
            History
          </button>

        </Link>


      </div>


    </>

  );

}


export default Home;