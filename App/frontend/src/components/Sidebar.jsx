import { Link } from "react-router-dom";


function Sidebar() {


  return (

    <aside className="theme-sidebar">


      <h2>
        Interview Tracker
      </h2>



      <nav>

        <ul>


          <li>
            <Link to="/home">
              Home
            </Link>
          </li>


          <li>
            <Link to="/dashboard">
              Dashboard
            </Link>
          </li>


          <li>
            <Link to="/upcoming">
              Upcoming
            </Link>
          </li>


          <li>
            <Link to="/history">
              History
            </Link>
          </li>


          <li>
            <Link to="/update">
              Add Interview
            </Link>
          </li>


          <li>
            <Link to="/profile">
              Profile
            </Link>
          </li>


        </ul>

      </nav>


    </aside>

  );

}


export default Sidebar;