import React, {useState} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer";

function RegisterForm(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const fromCheckout = location.state?.fromCheckout || false;

  function handleSubmit(e){
   e.preventDefault();

  fetch("http://localhost:5000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        alert(data.error);
      } else {
        
        if (fromCheckout) {
          navigate("/checkout");
        } else {
          navigate("/");
        }
      }
    })
    .catch(err => console.error("Register error:", err));
  }
  return (
    <>
    <div className="auth-form">
            <div className="auth">
                <h2>Sign in</h2>
                <form action="/register" method="POST" onSubmit={handleSubmit}>
                    <label>Email</label>
                    <input 
                      type="email"
                      value={email}
                      placeholder="Email"
                      onChange={(e) => {
                        const userEmail = e.target.value;
                        setEmail(userEmail);
                      }}
                      required />
                      <label>Password</label>
                      <input type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => {
                        const userPass = e.target.value;
                        setPassword(userPass);
                      }}
                      required />
                      <button type="submit">Sign in</button>
                </form>
                <Link to = "/login" state={{ fromCheckout }}>Already have an account?</Link>
            </div>
    </div>
    <Footer/>
    </>
  );
}
export default RegisterForm;