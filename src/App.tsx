// import Event from "./Event"
import { Outlet } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
// import Loop from "./components/loop";
// import PropsPage from "./components/PropsPage";
// import UseState from "./components/UseState";


// import Users from "./data.json"


function App(){
  return (
    <>
     {/* <UseState /> */}
      <Header /> 

      <Outlet /> 

      <Footer />
     

    </>
  )
};

export default App;