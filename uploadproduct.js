import React, { useState } from "react";
import Navbar from "./navbar";
import Sidebar from "./sidebar";
 

 function ProductUpload() { 
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
    regularPrice: "",   
    discountPrice: "",
    category: "",    
  });

  const categories = ["Electronics", "Clothing", "Books", "Home & Kitchen", "Toys"];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product Data:", formData);
    alert("Product Added Successfully!");
  };

  return (
    <>
    <Navbar/>
    <Sidebar/>
    <div className="container mt-5" style={{marginLeft:'240px'}}>
      <div className="card shadow-lg p-4">
        <h3 className="text-center mb-4">Add New Product</h3>
        <form onSubmit={handleSubmit}>
          
          {/* Product Title */}
          <div className="mb-3">
            <label className="form-label">Product Title</label>
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="Enter product title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          {/* Product Description */}
          <div className="mb-3">
            <label className="form-label">Product Description</label>
            <textarea
              name="description"
              className="form-control"
              placeholder="Enter product description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Product Image */}
          <div className="mb-3">
            <label className="form-label">Upload Product Image</label>
            <input
              type="file"
              name="image"
              className="form-control"
              accept="image/*"
              onChange={handleChange}
              required
            />
          </div>

          {/* Prices */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Regular Price ($)</label>
              <input
                type="number"
                name="regularPrice"
                className="form-control"
                placeholder="Enter regular price"
                value={formData.regularPrice}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Discount Price ($)</label>
              <input
                type="number"
                name="discountPrice"
                className="form-control"
                placeholder="Enter discount price"
                value={formData.discountPrice}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button type="submit" className="btn btn-primary px-5">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
}

export default ProductUpload;