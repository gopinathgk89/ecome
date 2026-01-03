import Navbar from "./navbar";
import Sidebar from "./sidebar"; 
import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";

 
export default function CouponManager() {
  const [couponTitle, setCouponTitle] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [coupons, setCoupons] = useState([]);

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!couponTitle || !expiryDate) {
      alert("Please enter all fields");
      return;
    }

    const newCoupon = {
      id: Date.now(),
      title: couponTitle,
      expiry: expiryDate,
    };

    setCoupons([...coupons, newCoupon]);
    setCouponTitle("");
    setExpiryDate("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this coupon?")) {
      setCoupons(coupons.filter((c) => c.id !== id));
    }
  };

  return (
  	<>
  	<Navbar/>
  	<Sidebar/>   
    <div className="container mt-5" style={{marginLeft:"240px"}}>
      <div className="card shadow-lg p-4">
        <h3 className="text-center mb-4">Coupon Code Management</h3>

        {/* Coupon Form */}
        <form onSubmit={handleCreateCoupon} className="mb-4">
          <div className="row g-3 align-items-end">
            <div className="col-md-5">
              <label className="form-label">Coupon Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter coupon title"
                value={couponTitle}
                onChange={(e) => setCouponTitle(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Expiry Date</label>
              <input
                type="date"
                className="form-control"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </div>
            <div className="col-md-3 text-center">
              <button type="submit" className="btn btn-primary w-100">
                Create Coupon
              </button>
            </div>
          </div>
        </form>

        {/* Coupon Table */}
        <table className="table table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th scope="col">Coupon Name</th>
              <th scope="col">Expiry Date</th>
              <th scope="col" className="text-center">Delete</th>
            </tr>
          </thead>
          <tbody>
            {coupons.length > 0 ? (
              coupons.map((coupon) => (
                <tr key={coupon.id}>
                  <td>{coupon.title}</td>
                  <td>{coupon.expiry}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(coupon.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center text-muted">
                  No coupons available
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
