import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          
          <img src={require('../logo.png')} alt="logo" className="navbar-logo-img" />
          <span className="logo-text">Food<b>Bridge</b></span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/browse" className={location.pathname === '/browse' ? 'active' : ''}>Find Food</Link>
          <Link to="/donate" className={location.pathname === '/donate' ? 'active' : ''}>Donate Food</Link>
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
          <Link to="/map" className={location.pathname === '/map' ? 'active' : ''}>🗺 Live Map</Link>
        </div>
        <div className="navbar-actions">
          <Link to="/login" className="btn-nav-outline">Login</Link>
          <Link to="/register" className="btn-nav-solid">Join Us</Link>
        </div>
      </div>
    </nav>
  );
}


          
          
          
          
          