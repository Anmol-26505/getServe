import React from "react";
import Navbar from "./components/Navbar";
import Animation from "./components/Animation";
import Info from "./components/info";
import Footer from "./components/Footer";
import Services from "./Pages/Services";
import useProviders from "./Hooks/useProvider";
import { getProviders } from "./API/Randomapi";
import ServiceDetails from "./components/ServiceDetails";

const App = () => {
  const Provider = useProviders();
  console.log(Provider);
  return (
    <div>
     
      <ServiceDetails/>
      
      {/*<Navbar/> 
      <Animation/>
      <Info/>
      <Footer/>
      <Services />*/
}
    </div>
  );
};

export default App;
