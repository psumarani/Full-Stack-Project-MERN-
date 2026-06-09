import React, { useState,useEffect} from 'react';
import "./App.css";
import Signup from './Signup.jsx';

function Login() {

  const [name,setname]=useState("Prasad");
  const [password,setpassword]=useState("1234");
  const[isSignup,setisSignup]=useState(false);

  console.log("value of variable name is",name);
  console.log("value of password",password);

  useEffect(()=>
    {
    console.log("Will be printed when name is updated");
    }
  ,[password]);
  

  function handlePassword(e) {
    setpassword(e.target.value);
  }

  function handleNameChange(e) {
    setname(e.target.value);
  }

  function handleSignup()
  {
    setisSignup(true);
  }

  return (
    
    <div>
      {
        isSignup ? <Signup></Signup> : <div className="login-container">
      
          <form className="login-form">
            <h1 className="login-title">Login</h1>
            <p className="login-name">Email:{name}</p>
            <p className='login-password'>Pass:{password}</p>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input type="email" name="email" id="email" placeholder="Enter your email" onChange={handleNameChange} />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input type="password" name="password" id="password" placeholder="Enter your password" onChange={handlePassword} />
            </div>

            <button type="submit">Login</button>
            <br />
            <button onClick={handleSignup}>Signup !</button>
          </form>
        </div>
      }
    </div>
    
  );
}

export default Login;
