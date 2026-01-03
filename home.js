import './App.css';
import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import Navbar from './Navbar.js';
import ImageSlider from "./slider.js"; 
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Bestproducts from './bestproducts.js';
import Trendingproducts from "./trendingproducts.js";
import Footer from "./footer.js"; 
import Rewiews from "./clientrewiews.js";
     

function Home() {
   return(

   <div >

    
    

      <div className="top-message">
      <marquee direction="left">
        Free shipping above ₹1000 🛍️ 
        </marquee>      
      </div> 
      <Navbar/>
      <ImageSlider/>
      <Bestproducts/>
      <Trendingproducts/>
      <Rewiews/>
      <Footer/>

       
     

  </div>



   	);
}
export default Home;

