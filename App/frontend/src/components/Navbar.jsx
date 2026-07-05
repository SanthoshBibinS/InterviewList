import { useNavigate } from "react-router-dom";


function Navbar() {


  const navigate = useNavigate();


  const user = JSON.parse(
    localStorage.getItem("user")
  );



  function handleLogout() {


    localStorage.removeItem(
      "token"
    );


    localStorage.removeItem(
      "user"
    );


    navigate("/");

  }



  return (

    <header className="theme-navbar">


      <h2>
        Interview Tracker
      </h2>



      <div>


        <span>
          Welcome, {user?.username}
        </span>



        <button
          className="theme-btn"
          onClick={handleLogout}
        >

          Logout

        </button>


      </div>


    </header>

  );

}


export default Navbar;