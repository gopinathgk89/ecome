
 
import React from "react";
import Home from './home.js';
import Navbar from './Navbar.js';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shopcart from './shopcart.js';
import Cartpage from './cartpage.js';
import Billing from './billingpage.js';
import Login from './login.js';
import Register from './register.js';
import Shop from "./shop.js";
import AdminLogin from "./admin/login.js"; 
import Dashboard from "./admin/dashboard.js";
import OrderPage from "./admin/orderpage.js"; 
import OrderView from "./admin/orderview.js"; 
import ProductUpload from "./admin/uploadproduct.js";
import ProductList  from "./admin/viewproduct.js";
import CouponManager from "./admin/coupon.js";
 
 
      
     
    
function App() {   
  return ( 

   <>       
    <BrowserRouter> 
      <Routes>
       <Route path="/" element={<Home />} /> 
       <Route path="/shopcart" element={<Shopcart />} />
        <Route path="/cartpage" element={<Cartpage />} />
         <Route path="/billingpage" element={<Billing />} />
         <Route path="/login" element={<Login/>}/>
         <Route path="/register" element={<Register/>}/>
          <Route path="/shop" element={<Shop/>}/> 

    
          <Route path="/admin/login" element={<AdminLogin/>}/>
          <Route path="/admin/dashboard" element={<Dashboard/>}/>
          <Route path="/admin/orderpage" element={<OrderPage/>}/>
          <Route path="/admin/orderview" element={<OrderView/>}/>
           <Route path="/admin/uploadproduct" element={<ProductUpload/>}/>
           <Route path="/admin/viewproduct" element={<ProductList/>}/>
           <Route path="/admin/coupon" element={<CouponManager/>}/>

    
      </Routes>
    </BrowserRouter>
  


  </> 
     
  ); 
}

export default App;
