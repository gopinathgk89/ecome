import React, { useState } from 'react';
import  Navbar from "./Navbar.js";
 import './App.css';
 import champor from "./champor.jpg";
import agarbathi from "./agarbathi.jpg";
import vilaku from "./vilaku.jpg";
import Footer from "./footer.js";



function Shop() {
  const [showSidebar, setShowSidebar] = useState(false);

  return ( 
    <>    
      <Navbar/>              
      {/* Desktop/Laptop Filter */} 
      <div className="filter-bar d-none d-md-flex justify-content-between align-items-center p-3  shadow-sm">
        <div className="d-flex align-items-center gap-3">
          <div>
            <label className="form-label fw-bold">Category:</label>
            <select className="form-select">
              <option>All</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Books</option>
            </select>
          </div>
          <div>
            <label className="form-label fw-bold">Price Range:</label>
            <input type="range" className="form-range" min="0" max="1000" />
          </div>
        </div>

      </div>


      <h3
          style={{
            marginTop: "60px",
            display: "inline-block",
            borderBottom: "4px solid orange",
            paddingBottom: "5px",
            color: "#333",
            marginLeft:"80px"
          }}
        >Shop </h3>
        
      
      <div className="container-fluid" style={{marginTop:"46px"}}>
      <div className="row gx-4">
        {/* Repeat this column for each product */} 
        <div className="col-lg-3 col-sm-6 mb-4 ">
          <div className="card product-card bg-white border-white shadow-sm text-center">
            <img src={champor} className="card-img-top product-img" alt="Organic Rice" />
            <div className="card-body">
              <h5 className="card-title">Organic Rice</h5>
              <p className="card-text">₹100 - 1kg</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn  btn-sm btn-warning" >Buy Now</button>
                <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>

        {/* Product 2 */}
        <div className="col-lg-3 col-sm-6 mb-4">
          <div className="card product-card bg-white border-white shadow-sm text-center">
            <img src={agarbathi} className="card-img-top product-img" alt="Herbal Tea" />
            <div className="card-body">
              <h5 className="card-title">Herbal Tea</h5>
              <p className="card-text">₹80 - 250g</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn btn-warning btn-sm">Buy Now</button>
                <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>

        {/* Product 3 */}
        <div className="col-lg-3 col-sm-6 mb-4">
          <div className="card product-card bg-white border-white shadow-sm text-center">
            <img src={vilaku} className="card-img-top product-img" alt="Wood Oil" />
            <div className="card-body">
              <h5 className="card-title">Wood Pressed Oil</h5>
              <p className="card-text">₹150 - 500ml</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn btn-warning btn-sm">Buy Now</button>
                <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>

        {/* Product 4 */}
        <div className="col-lg-3 col-sm-6 mb-4">
          <div className="card product-card bg-white border-white shadow-sm text-center">
            <img src={agarbathi} className="card-img-top product-img" alt="Honey" />
            <div className="card-body">
              <h5 className="card-title">Natural Honey</h5>
              <p className="card-text">₹120 - 200ml</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn btn-warning btn-sm">Buy Now</button>
                <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>

         <div className="col-lg-3 col-sm-6 mb-4">
          <div className="card product-card bg-white border-white shadow-sm text-center">
            <img src={agarbathi} className="card-img-top product-img" alt="Honey" />
            <div className="card-body">
              <h5 className="card-title">Natural Honey</h5>
              <p className="card-text">₹120 - 200ml</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn btn-warning btn-sm">Buy Now</button>
                <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>  
        </div>


        {/* Product 3 */}
        <div className="col-lg-3 col-sm-6 mb-4">
          <div className="card product-card bg-white border-white shadow-sm text-center">
            <img src={vilaku} className="card-img-top product-img" alt="Wood Oil" />
            <div className="card-body">
              <h5 className="card-title">Wood Pressed Oil</h5>
              <p className="card-text">₹150 - 500ml</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn btn-warning btn-sm">Buy Now</button>
                <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add more if needed */}
      </div>
    
      </div>






      
      

      {/* Mobile Filter Icon */}
      <div className="d-flex d-md-none justify-content-between align-items-center p-2 bg-light shadow-sm">
        <h5 className="m-0">Products</h5>
        <button className="btn btn-outline-primary" onClick={() => setShowSidebar(true)}>
          <i className="bi bi-filter"></i> Filter
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${showSidebar ? 'show' : ''}`}>
        <div className="sidebar-header d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5>Filters</h5>
          <button className="btn-close" onClick={() => setShowSidebar(false)}></button>
        </div>
        <div className="p-3">
          <div className="mb-3">
            <label className="form-label fw-bold">Category</label>
            <select className="form-select">
              <option>All</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Books</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Price Range</label>
            <input type="range" className="form-range" min="0" max="1000" />
          </div>
        </div>
      </div>    

      {/* Backdrop */}
      {showSidebar && <div className="backdrop" onClick={() => setShowSidebar(false)}></div>}





     <Footer/>  
    </>
  );
}

export default Shop;
