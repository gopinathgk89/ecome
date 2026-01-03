import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
   
function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");    

   const dummyUser = {
    username: "admin",
    password: "1234"
  }; 
 const navigate = useNavigate();  
  const handleLogin = (e) => {
       e.preventDefault();
    if (username === dummyUser.username && password === dummyUser.password) {
      sessionStorage.setItem("adminUser", username);
      navigate("/admin/dashboard");
    } else {
      alert("Please give right username or password");
    } 
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
        <h3 className="text-center mb-4">Admin Login</h3>
        <form onSubmit={handleLogin}>
          {/* Username Field */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>

          {/* Password Field */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          {/* Login Button */}
          <div className="d-grid">
            <button type="submit" className="btn btn-primary" style={{borderRadius:'17px'}}>
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
  