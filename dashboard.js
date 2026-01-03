import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "./navbar.js";
import Sidebar from "./sidebar.js";
  
function Dashboard() {
  const [adminUser, setAdminUser] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = sessionStorage.getItem("adminUser");
    if (!user) {
      navigate("/admin/login"); // Redirect if not logged in
    } else {
      setAdminUser(user); 
    }
  }, [navigate]); 

  const handleLogout = () => {
    sessionStorage.removeItem("adminUser");
    navigate("/admin/login");
  };
 
  return ( 
    <>
    <AdminNavbar Logout={handleLogout}/>
    <Sidebar />
    <div className="container mt-5">
      <h2>Welcome, {adminUser}</h2>
      <p>This is the admin dashboard page.</p>
      <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
    </div>
    </>
  );
}

export default Dashboard;
