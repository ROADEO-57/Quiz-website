import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const endpoint = isSignUp
      ? 'http://localhost:5000/api/auth/signup'
      : 'http://localhost:5000/api/auth/login';

    const payload = isSignUp
      ? { name: username, email, password }
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      console.log('Data from Server:', data);

      if (response.ok) {

        if (isSignUp) {
          // Navigate to Home.jsx after signup
          navigate('/home');
        } else {
          // For login, store token and navigate
          const token = data.token;
          localStorage.setItem('token', token);
          navigate('/home');
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className={`Container ${isSignUp ? "right-panel-active" : ""}`}>
      {/* Sign Up Form */}
      <div className="form-container sign-up-container">
        <form className="mh-form" onSubmit={handleSubmit}>
          <h1 className="js-h1">Create Account</h1>
         
         
          <input className="ua-input" type="text" name="name" placeholder="Name" onChange={(e) => setUsername(e.target.value)} />
          <input className="ua-input" type="email" name="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input className="ua-input" type="password" name="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button className="na-button" type="submit">Sign Up</button>
        </form>
      </div>

      {/* Sign In Form */}
      <div className="form-container sign-in-container">
        <form className="mh-form" onSubmit={handleSubmit}>
          <h1 className="js-h1">Sign In</h1>
          
         
          <input className="ua-input" type="email" name="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input className="ua-input" type="password" name="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <a href="#" className="ah-a">Forgot your password?</a>
          <button className="na-button" type="submit">Sign In</button>
        </form>
      </div>

      {/* Overlay */}
      <div className="Overlay-container">
        <div className="Overlay">
          <div className="Overlay-panel Overlay-left">
            <h1 className="js-h1">Welcome Back!</h1>
            <p className="aw-p">To keep connected with us, please log in with your personal info.</p>
            <button  className="Ghost na-button" onClick={toggleForm}>
              Sign In
            </button>
          </div>
          <div className="Overlay-panel Overlay-right">
            <h1 className="js-h1">Hello, Friend!</h1>
            <p className="aw-p">Enter your details and Start sharing KINDNESS!</p>
            <button type="submit" className="Ghost na-button" onClick={toggleForm}>
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
