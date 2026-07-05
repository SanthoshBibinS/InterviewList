function StatCard({
  title,
  value,
}) {


  return (

    <div className="theme-card">


      <h3>
        {title}
      </h3>


      <p>
        {value}
      </p>


    </div>

  );

}


export default StatCard;