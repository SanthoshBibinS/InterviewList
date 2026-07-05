import { useNavigate } from "react-router-dom";


function InterviewCard({
  interview,
  onDelete,
}) {


  const navigate = useNavigate();



  return (

    <div className="theme-card">


      <h2>
        {interview.company}
      </h2>


      <p>
        <strong>Role:</strong>{" "}
        {interview.role}
      </p>


      <p>
        <strong>Date:</strong>{" "}
        {interview.date}
      </p>


      <p>
        <strong>Time:</strong>{" "}
        {interview.time}
      </p>


      <p>
        <strong>Round:</strong>{" "}
        {interview.round}
      </p>


      <p>
        <strong>Mode:</strong>{" "}
        {interview.mode}
      </p>


      <p>
        <strong>Status:</strong>{" "}
        {interview.status}
      </p>



      <button
        className="theme-btn"
        onClick={() =>
          navigate(
            `/update/${interview.id}`
          )
        }
      >

        Edit

      </button>



      <button
        className="theme-btn"
        onClick={() =>
          onDelete(interview.id)
        }
      >

        Delete

      </button>


    </div>

  );

}


export default InterviewCard;