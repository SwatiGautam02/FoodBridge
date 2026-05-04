import React, { useState } from 'react';
import './Donate.css';

export default function Donate() {
  const [form, setForm] = useState({ name: '', food: '', qty: '', expiry: '', city: '', type: '', desc: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="donate-page page">
        <div className="success-screen">
          <div className="success-emoji">🎉</div>
          <h2 className="success-title">Food Listed Successfully!</h2>
          <p className="success-desc">Nearby NGOs & volunteers have been notified. Your food will be rescued soon!</p>
          <div className="success-card">
            <p><strong>Food:</strong> {form.food}</p>
            <p><strong>Quantity:</strong> {form.qty}</p>
            <p><strong>City:</strong> {form.city}</p>
            <p><strong>Expires in:</strong> {form.expiry} hours</p>
          </div>
          <button className="btn-primary" onClick={() => setSubmitted(false)}>Donate More Food</button>
        </div>
      </div>
    );
  }

  return (
    <div className="donate-page page">
      <div className="donate-hero">
        <h1 className="donate-title">Donate Surplus Food</h1>
        <p className="donate-sub">List your leftover food and help feed those in need</p>
      </div>

      <div className="donate-body">
        <div className="donate-info">
          <h2 className="info-title">Why Donate?</h2>
          <div className="info-item">
            <span className="info-icon">🌍</span>
            <div>
              <h4>Reduce Food Waste</h4>
              <p>40% of food produced in India goes to waste. Your donation makes a real difference.</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">❤️</span>
            <div>
              <h4>Feed the Hungry</h4>
              <p>Millions go to bed hungry every night. One meal from you can change someone's day.</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">⚡</span>
            <div>
              <h4>Fast & Easy</h4>
              <p>List your food in under 2 minutes. NGOs will contact you and arrange pickup.</p>
            </div>
          </div>
          <div className="donate-stats-mini">
            <div className="dsm-item">
              <span className="dsm-num">2,400+</span>
              <span className="dsm-label">Meals rescued</span>
            </div>
            <div className="dsm-item">
              <span className="dsm-num">180+</span>
              <span className="dsm-label">Active donors</span>
            </div>
          </div>
        </div>

        <div className="donate-form-wrap card">
          <h2 className="form-title">List Your Food</h2>
          <p className="form-subtitle">Fill in the details below and we'll notify nearby NGOs instantly</p>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name / Organization</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Sharma Restaurant" required />
              </div>
              <div className="form-group">
                <label>Food Type</label>
                <select name="type" value={form.type} onChange={handleChange} required>
                  <option value="">Select type</option>
                  <option>Restaurant / Dhaba</option>
                  <option>Bakery</option>
                  <option>Home Kitchen</option>
                  <option>Tiffin Service</option>
                  <option>Cafe</option>
                  <option>Event / Party</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Food Item Name</label>
              <input name="food" value={form.food} onChange={handleChange} placeholder="e.g. Dal Makhani + Rice" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Quantity</label>
                <input name="qty" value={form.qty} onChange={handleChange} placeholder="e.g. 20 portions" required />
              </div>
              <div className="form-group">
                <label>Expires in (hours)</label>
                <input name="expiry" type="number" value={form.expiry} onChange={handleChange} placeholder="e.g. 4" required />
              </div>
            </div>
            <div className="form-group">
              <label>Your City</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="e.g. Delhi" required />
            </div>
            <div className="form-group">
              <label>Additional Notes (optional)</label>
              <textarea name="desc" value={form.desc} onChange={handleChange} rows={3} placeholder="Any allergy info, pickup instructions..." />
            </div>
            <button type="submit" className="btn-primary submit-btn">
              🍱 List Food for Donation
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
