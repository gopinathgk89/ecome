import React from "react";
import Navabr from "./Navbar.js";
  

     
    

function Register() {
	return(

     <div style={{background:"lightgray"}}>
    
    <Navabr/>

   
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="card shadow p-4 w-100" style={{ maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <img src="/logo.png" alt="Logo" style={{ width: '80px' }} />
          <h4 className="mt-2">Create Account</h4>
        </div>

        <form>
          <div className="mb-3">
            <label>Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" style={{borderColor:"blue"}} />
          </div>

          <div className="mb-3">
            <label>Email address</label>
            <input type="email" className="form-control" placeholder="Enter your email" style={{borderColor:"blue"}}/>
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" placeholder="Enter your password" style={{borderColor:"blue"}}/>
          </div>

          <div className="d-grid mb-3">
            <button type="submit" className="btn " style={{background:"orange",color:'white',borderRadius:"17px"}}>Register</button>
          </div>
 
          <div className="text-center mb-2">OR</div>

          <div className="d-grid">
            <button type="button" className="btn btn-primary" style={{borderRadius:"17px"}}>
              <i className="bi bi-google me-2"></i> Sign up with Google
            </button>
          </div>
        </form>
      </div>
    </div>




     </div>




		);
	
}

export default Register;