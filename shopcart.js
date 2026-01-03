  
 import Navbar from "./Navbar.js";
 import "bootstrap/dist/css/bootstrap.min.css";
 import React, { useState } from "react";
 import 'bootstrap-icons/font/bootstrap-icons.css';
 import './shopcart.css';
 import agarbathi from "./agarbathi.jpg";
 import Footer from "./footer.js";
 import champor from "./champor.jpg";
 import vilaku from "./vilaku.jpg";



 function  Shopcart() {
 const [review, setReview] = useState("");

  const handleSendReview = () => {
    alert("Your review has been submitted (not saved in DB)");
    setReview("");
  }; 
 	return(
 
   <>
   <Navbar/>  
   <div className="container my-5">
      <div className="row">
        {/* Image */}
        <div className="col-md-6 text-center">
          <div className="img-container">
            <img
              src={agarbathi} // Replace with your actual image path
              alt="Product"
              className="img-fluid zoom-image"
            style={{
              width:"320px",
              height:"400px"
            }}/>
          </div>
        </div>

        {/* Product Info */}
        <div className="col-md-6" style={{marginTop:"20px"}}>
          <h3>Mix Flowers Designer Wedding Garlands – 1 Pair</h3>
          <h4 className="text-danger">₹ 8,499.00</h4>
          <div className="d-flex mb-3">
            <button className="btn btn-outline-secondary me-2">-</button>
            <span className="px-2 mt-1">1</span>
            <button className="btn btn-outline-secondary ms-2">+</button>
          </div>
          <button className="btn btn-primary me-2" style={{borderRadius:"17px",width:"120px"}}>Add to Cart</button>
          <button className="btn "  style={{borderRadius:"17px",background:"orange",width:"200px"}}>Buy Now</button>

          <p className="mt-3"><strong>SKU:</strong> DG013</p>
          <p><strong>Categories:</strong> Designer Garlands, Flower Garlands</p>
          <p><strong>Tags:</strong> Designer Reception Garland, Designer Wedding Garlands, Jaimala Varmala Garlands</p>

          {/* Share Icons */}
          <div className="mt-3">
            <p><strong>Share:</strong></p>
            <a href="#" className="btn btn-outline-success me-2">
              <i className="bi bi-whatsapp"></i> WhatsApp
            </a>
            <a href="#" className="btn btn-outline-primary me-2">
              <i className="bi bi-facebook"></i> Facebook
            </a>
            <a href="#" className="btn btn-outline-danger">
              <i className="bi bi-instagram"></i> Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="row mt-5">
        <div className="col-12">
          <ul className="nav nav-tabs" id="myTab" role="tablist">
            <li className="nav-item" role="presentation">
              <button className="nav-link active" id="desc-tab" data-bs-toggle="tab" data-bs-target="#description" type="button" role="tab">
                Description
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button className="nav-link" id="review-tab" data-bs-toggle="tab" data-bs-target="#reviews" type="button" role="tab">
                Reviews
              </button>
            </li>
          </ul>

          <div className="tab-content border p-3" id="myTabContent">
            {/* Description */}
            <div className="tab-pane fade show active" id="description" role="tabpanel">
              <p>
                This is a beautiful designer wedding garland made of mixed flowers. Perfect for traditional Indian weddings like Jaimala or Varmala ceremony.
              </p>
            </div>

            {/* Reviews */}
            <div className="tab-pane fade" id="reviews" role="tabpanel">
              <div className="mb-3">
                <p><strong>Customer Reviews:</strong></p>
                <ul>
                  <li>🌟🌟🌟🌟🌟 Excellent quality and beautiful design!</li>
                  <li>🌟🌟🌟🌟 Fast delivery and worth the price.</li>
                </ul>
              </div>

              {/* Write Review */}
              <div className="mb-3">
                <label htmlFor="reviewText" className="form-label"><strong>Write your review:</strong></label>
                <textarea
                  className="form-control"
                  id="reviewText"
                  rows="3"
                  placeholder="Enter your review here..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                ></textarea>
              </div>
              <button
                className="btn btn-outline-primary"
                onClick={handleSendReview}
              >
                Send Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>






        <h3
          style={{
            marginTop: "30px",
            display: "inline-block",
            borderBottom: "4px solid orange",
            paddingBottom: "5px",
            color: "#333",
            marginLeft:"47px"
          }}
        >Related products </h3>
        
      
      <div className="container-fluid" style={{marginTop:"49px"}}>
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

        {/* Add more if needed */}
      </div>
    
      </div>
    <Footer/>
   </> 


 		);
 }          

 export default Shopcart;