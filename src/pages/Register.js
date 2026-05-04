import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="auth-page page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo">🌿</div>
          <h1 className="auth-brand-name">FoodBridge</h1>
        </div>
        <h2 className="auth-headline">Be the change<br />India needs</h2>
        <p className="auth-tagline">Whether you're a restaurant, NGO or volunteer — your role matters.</p>
        <div className="role-cards">
          <div className="role-card">🏪<span>Donor</span></div>
          <div className="role-card">🤝<span>NGO</span></div>
          <div className="role-card">🚗<span>Volunteer</span></div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-card card">
          <h2 className="auth-title">Create Account 🌱</h2>
          <p className="auth-sub">Join FoodBridge today — it's free!</p>
          <div className="form-group">
            <label>Full Name / Organization</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Sharma Restaurant" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>I am a...</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="">Select your role</option>
              <option>Restaurant / Dhaba / Bakery</option>
              <option>Home / Individual Donor</option>
              <option>NGO / Trust</option>
              <option>Volunteer</option>
            </select>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Create a strong password" />
          </div>
          <button className="btn-primary auth-btn">Create Account →</button>
          <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
}
