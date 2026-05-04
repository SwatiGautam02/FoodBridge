import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="auth-page page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo">🌿</div>
          <h1 className="auth-brand-name">FoodBridge</h1>
        </div>
        <h2 className="auth-headline">Fighting hunger,<br />reducing waste</h2>
        <p className="auth-tagline">Join thousands of donors, NGOs & volunteers making a difference across India.</p>
        <div className="auth-stats">
          <div className="auth-stat"><span className="as-num">2,400+</span><span className="as-label">Meals rescued</span></div>
          <div className="auth-stat"><span className="as-num">45+</span><span className="as-label">NGO partners</span></div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-card card">
          <h2 className="auth-title">Welcome back 👋</h2>
          <p className="auth-sub">Login to continue rescuing meals</p>
          <div className="form-group">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter your password" />
          </div>
          <button className="btn-primary auth-btn">Login →</button>
          <p className="auth-switch">Don't have an account? <Link to="/register">Sign up free</Link></p>
        </div>
      </div>
    </div>
  );
}
