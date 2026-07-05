function Profile() {


  const user = JSON.parse(
    localStorage.getItem("user")
  );



  return (

    <>


      <h1>
        Profile
      </h1>



      <section className="theme-card">


        <h2>
          User Information
        </h2>



        <p>

          <strong>
            Full Name:
          </strong>

          {" "}

          {user?.fullName}

        </p>



        <p>

          <strong>
            Username:
          </strong>

          {" "}

          {user?.username}

        </p>



        <p>

          <strong>
            Email:
          </strong>

          {" "}

          {user?.email}

        </p>



      </section>


    </>

  );

}


export default Profile;