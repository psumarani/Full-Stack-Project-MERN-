import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();

  const passwordValid = (pw) => {
    const re = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?]).{6,}$/;
    return re.test(pw);
  };

  function handleSubmit(e) {
    e.preventDefault();
    const errs = [];
    if (!name.trim()) errs.push('Name is required');
    if (!email.trim()) errs.push('Email is required');
    if (!passwordValid(password))
      errs.push(
        'Password must be at least 6 characters, include an uppercase letter, a number and a special character'
      );
    if (password !== confirm) errs.push('Passwords do not match');

    setErrors(errs);
    if (errs.length === 0) {
      localStorage.setItem('user', email);
      localStorage.setItem('token', Math.random().toString(36).slice(2));
      navigate('/home');
    }
  }

  return (
    <div className="login-container">
      <form className="login-form signup-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Create an Account</h2>

        {errors.length > 0 && (
          <div
            style={{
              background: '#ffe6e6',
              color: '#7f1d1d',
              padding: 8,
              borderRadius: 6,
              marginBottom: 12,
            }}
          >
            <ul style={{ margin: 0, paddingLeft: 16 }}>
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="confirm">Confirm Password</label>
          <input
            id="confirm"
            name="confirm"
            type="password"
            placeholder="Repeat your password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
          <button type="submit">Sign up</button>
        </div>
      </form>
    </div>
  );
}

export default Signup;
