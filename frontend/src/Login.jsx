import React, { useState, useEffect } from 'react';
import './App.css';
import Signup from './Signup.jsx';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [name, setname] = useState('ABC');
  const [password, setpassword] = useState('1234');
  const [isSignup, setisSignup] = useState(false);
  const navigate = useNavigate();

  console.log('value of variable name is', name);
  console.log('value of password', password);

  useEffect(() => {
    console.log('Will be printed when name is updated');
  }, [password]);

  function handlePassword(e) {
    setpassword(e.target.value);
  }

  function handleNameChange(e) {
    setname(e.target.value);
  }

  function handleSignup() {
    setisSignup(true);
  }

  function handleSubmit(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    // In this demo, accept any non-empty credentials
    if (name && password) {
      localStorage.setItem('user', name);
      localStorage.setItem('token', Math.random().toString(36).slice(2));
      navigate('/home');
    } else {
      alert('Please enter email and password');
    }
  }

  return (
    <div>
      {isSignup ? (
        <Signup></Signup>
      ) : (
        <div className="login-container">
          <form className="login-form">
            <h1 className="login-title">Login</h1>
            <p className="login-name">Email:{name}</p>
            <p className="login-password">Pass:{password}</p>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email"
                onChange={handleNameChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter your password"
                onChange={handlePassword}
              />
            </div>

            <button type="button" onClick={handleSubmit}>
              Login
            </button>
            <br />
            <button type="button" onClick={handleSignup}>
              Signup !
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Login;
