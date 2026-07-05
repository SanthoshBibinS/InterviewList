import Navbar from "./Navbar";
import Sidebar from "./Sidebar";


function Layout({ children }) {

  return (

    <div className="theme-bg">

      <Navbar />


      <div className="theme-layout">

        <Sidebar />


        <main className="theme-content">

          {children}

        </main>


      </div>


    </div>

  );

}


export default Layout;