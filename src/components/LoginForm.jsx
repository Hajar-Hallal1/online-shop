import React, {useState} from "react";
import Footer from "./Footer";
import CheckoutForm from "./CheckoutForm";
import { Link, useLocation, useNavigate } from "react-router-dom";

function LoginForm(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const fromCheckout = location.state?.fromCheckout || false;
  
  function handleSubmit(e){
   e.preventDefault();

  fetch("http://localhost:5000/login", {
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
    .catch(err => console.error("Login error:", err));
  }

  return (
    <>
    <div className="auth-form">
            <div className="auth">
                <h2>Login</h2>
                <form action="/login" method="POST" onSubmit={handleSubmit}>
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
                      <button type="submit">Login</button>
                </form>
                <Link className="auth-link" to = "/register" state={{ fromCheckout }}>Don't have an account?</Link>

            </div>
    </div>
    <Footer/>
    </>
  );
}
export default LoginForm;
