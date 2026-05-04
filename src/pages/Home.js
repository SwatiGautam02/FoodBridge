
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { num: '2,400+', label: 'Meals Rescued', icon: '🍱' },
  { num: '180+', label: 'Active Donors', icon: '🏪' },
  { num: '45+', label: 'NGO Partners', icon: '🤝' },
  { num: '12 Cities', label: 'Across India', icon: '🇮🇳' },
];

const howItWorks = [
  { step: '01', title: 'Donor Lists Food', desc: 'Restaurants, homes & bakeries post surplus food with quantity and expiry time.', icon: '📋' },
  { step: '02', title: 'NGO Gets Notified', desc: 'Nearby NGOs and volunteers instantly receive alerts about available food.', icon: '🔔' },
  { step: '03', title: 'Food Gets Rescued', desc: 'Volunteers pick up and deliver food to those who need it most.', icon: '🚗' },
];

const foodItems = [
  { name: 'Dal Makhani + Rice', donor: 'Sharma Restaurant', qty: '20 portions', expiry: '3 hrs left', emoji: '🍛', tag: 'Restaurant' },
  { name: 'Fresh Bread & Pastries', donor: 'City Bakery', qty: '15 items', expiry: '5 hrs left', emoji: '🍞', tag: 'Bakery' },
  { name: 'Veg Biryani', donor: 'Home Kitchen', qty: '8 portions', expiry: '2 hrs left', emoji: '🍚', tag: 'Home' },
  { name: 'Tiffin Meals', donor: 'Annapurna Tiffins', qty: '30 boxes', expiry: '4 hrs left', emoji: '🥘', tag: 'Tiffin' },
];

export default function Home() {
  return (
    <div className="home page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge hero-badge">
            <span className="badge-dot"></span>
            Live food redistribution platform · India
          </div>
          <h1 className="hero-title">
            Turn surplus food into<br />
            <span className="hero-highlight">someone's next meal</span>
          </h1>
          <p className="hero-desc">
            FoodBridge connects restaurants, homes & NGOs to eliminate food waste
            and fight hunger across India — one meal at a time.
          </p>
          <div className="hero-btns">
            <Link to="/donate" className="btn-primary">Donate Food 🍱</Link>
            <Link to="/browse" className="btn-outline">Find Donations</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card-float card-1">
            <span>🍛</span>
            <div>
              <p className="hcf-title">Dal + Rice Available</p>
              <p className="hcf-sub">Sharma Restaurant · 3 hrs left</p>
            </div>
          </div>
          <div className="hero-card-float card-2">
            <span>✅</span>
            <div>
              <p className="hcf-title">Meal Rescued!</p>
              <p className="hcf-sub">Robin Hood Army picked up</p>
            </div>
          </div>
          <div className="hero-blob"></div>
      <div className="hero-illustration">
        <img src={require('../hero.png')} alt="food donation" className="hero-img" />
      </div>
      </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card card" key={i}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="section how-section">
        <div className="badge" style={{marginBottom: 16}}>Simple Process</div>
        <h2 className="section-title">How FoodBridge Works</h2>
        <p className="section-subtitle">Three simple steps to rescue food and feed the hungry</p>
        <div className="how-grid">
          {howItWorks.map((h, i) => (
            <div className="how-card card" key={i}>
              <div className="how-step">{h.step}</div>
              <div className="how-icon">{h.icon}</div>
              <h3 className="how-title">{h.title}</h3>
              <p className="how-desc">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Available Food */}
      <section className="section food-section">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom: 32}}>
          <div>
            <div className="badge" style={{marginBottom: 12}}>Live Now</div>
            <h2 className="section-title" style={{marginBottom:0}}>Food Available Nearby</h2>
          </div>
          <Link to="/browse" className="btn-outline" style={{padding:'10px 22px', fontSize:14}}>See All →</Link>
        </div>
        <div className="food-grid">
          {foodItems.map((f, i) => (
            <div className="food-card card" key={i}>
              <div className="food-emoji-wrap">
                <span className="food-emoji">{f.emoji}</span>
                <span className="food-tag badge">{f.tag}</span>
              </div>
              <div className="food-body">
                <h3 className="food-name">{f.name}</h3>
                <p className="food-donor">by {f.donor}</p>
                <div className="food-meta-row">
                  <span className="food-qty">📦 {f.qty}</span>
                  <span className="food-expiry badge badge-amber">⏱ {f.expiry}</span>
                </div>
                <Link to="/browse" className="btn-primary food-btn">Reserve Now</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">Ready to make a difference?</h2>
          <p className="cta-desc">Join hundreds of restaurants, homes & NGOs already using FoodBridge</p>
          <div className="cta-btns">
            <Link to="/register" className="btn-accent">Get Started Free</Link>
            <Link to="/browse" className="btn-outline" style={{color:'white', borderColor:'white'}}>Explore Platform</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <div className="logo-icon">🌿</div>
            <span className="logo-text">Food<b>Bridge</b></span>
          </div>
          <p className="footer-tagline">Fighting hunger, reducing waste — one meal at a time.</p>
          <p className="footer-copy">© 2026 FoodBridge · Made with ❤️ in India</p>
        </div>
      </footer>
    </div>
  );
}