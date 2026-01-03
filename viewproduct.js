import React, { useState } from "react";
import Navbar from "./navbar";
import Sidebar from "./sidebar"; 
import "bootstrap/dist/css/bootstrap.min.css";

export default function ProductList() {
  const [products, setProducts] = useState([    
    {
      id: 1,
      image: "https://via.placeholder.com/80",
      name: "Smartphone",
      price: 500,
      discountPrice: 450,
      category: "Electronics",
    },
    {
      id: 2,
      image: "https://via.placeholder.com/80",
      name: "T-Shirt",
      price: 20,
      discountPrice: 15,
      category: "Clothing",
    },
  ]);

  const handleEdit = (id) => {
    alert(`Edit product with ID: ${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
  	<>
  	<Navbar/>
  	<Sidebar/>
    <div className="container mt-5" style={{marginLeft:"240px"}}>
      <div className="card shadow-lg p-4">
        <h3 className="text-center mb-4">Product List</h3>
        <table className="table table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th scope="col">Image</th>
              <th scope="col">Product Name</th>
              <th scope="col">Price</th>
              <th scope="col">Category</th>
              <th scope="col" className="text-center">Edit</th>
              <th scope="col" className="text-center">Delete</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="img-thumbnail"
                      style={{ width: "80px", height: "80px", objectFit: "cover" }}
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>
                    <span className="text-muted text-decoration-line-through me-2">
                      ${product.price}
                    </span>
                    <span className="fw-bold text-success">
                      ${product.discountPrice}
                    </span>
                  </td>
                  <td>{product.category}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => handleEdit(product.id)}
                    >
                      Edit
                    </button>
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
}
