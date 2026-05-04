
import React, { useState } from 'react';
import './Browse.css';

const allFood = [
  { name: 'Dal Makhani + Rice', donor: 'Sharma Restaurant', qty: '20 portions', expiry: '3 hrs', emoji: '🍛', tag: 'Restaurant', city: 'Delhi', status: 'available' },
  { name: 'Fresh Bread & Pastries', donor: 'City Bakery', qty: '15 items', expiry: '5 hrs', emoji: '🍞', tag: 'Bakery', city: 'Mumbai', status: 'available' },
  { name: 'Veg Biryani', donor: 'Home Kitchen', qty: '8 portions', expiry: '2 hrs', emoji: '🍚', tag: 'Home', city: 'Bangalore', status: 'available' },
  { name: 'Tiffin Meals', donor: 'Annapurna Tiffins', qty: '30 boxes', expiry: '4 hrs', emoji: '🥘', tag: 'Tiffin', city: 'Delhi', status: 'available' },
  { name: 'Paneer Butter Masala', donor: 'Hotel Sagar', qty: '12 portions', expiry: '6 hrs', emoji: '🍲', tag: 'Restaurant', city: 'Pune', status: 'available' },
  { name: 'Fruit Salad Bowls', donor: 'Fresh & Fruity Cafe', qty: '10 bowls', expiry: '1 hr', emoji: '🥗', tag: 'Cafe', city: 'Mumbai', status: 'urgent' },
  { name: 'Samosas & Snacks', donor: 'Raj Sweets', qty: '50 pieces', expiry: '3 hrs', emoji: '🥟', tag: 'Bakery', city: 'Jaipur', status: 'available' },
  { name: 'South Indian Thali', donor: 'Udupi Bhavan', qty: '25 plates', expiry: '2 hrs', emoji: '🍽️', tag: 'Restaurant', city: 'Bangalore', status: 'urgent' },
];

const tags = ['All', 'Restaurant', 'Bakery', 'Home', 'Cafe', 'Tiffin'];

export default function Browse() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [reserved, setReserved] = useState([]);

  const filtered = allFood.filter(f =>
    (filter === 'All' || f.tag === filter) &&
    (f.name.toLowerCase().includes(search.toLowerCase()) || f.donor.toLowerCase().includes(search.toLowerCase()))
  );

  const reserve = (name) => {
    setReserved(prev => [...prev, name]);
  };

  return (
    <div className="browse-page page">
      <div className="browse-hero">
        <div className="browse-hero-inner">
          <h1 className="browse-title">Find Food Near You</h1>
          <p className="browse-sub">Browse available donations from restaurants, homes & bakeries</p>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search food or donor name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="browse-body">
        <div className="filter-bar">
          {tags.map(t => (
            <button
              key={t}
              className={`filter-btn ${filter === t ? 'active' : ''}`}
              onClick={() => setFilter(t)}
            >
              {t}
            </button>
          ))}
          <span className="results-count">{filtered.length} items found</span>
        </div>

        <div className="browse-grid">
          {filtered.map((f, i) => (
            <div className={`browse-card card ${f.status === 'urgent' ? 'urgent' : ''}`} key={i}>
              {f.status === 'urgent' && <div className="urgent-ribbon">⚡ Urgent</div>}
              <div className="browse-emoji-wrap">
                <span className="browse-emoji">{f.emoji}</span>
              </div>
              <div className="browse-body-inner">
                <div className="browse-tags-row">
                  <span className="badge">{f.tag}</span>
                  <span className="browse-city">📍 {f.city}</span>
                </div>
                <h3 className="browse-name">{f.name}</h3>
                <p className="browse-donor">by {f.donor}</p>
                <div className="browse-meta">
                  <div className="browse-meta-item">
                    <span className="meta-icon">📦</span>
                    <span>{f.qty}</span>
                  </div>
                  <div className="browse-meta-item">
                    <span className="meta-icon">⏱</span>
                    <span>{f.expiry} left</span>
                  </div>
                </div>
                <button
                  className={`btn-primary browse-btn ${reserved.includes(f.name) ? 'reserved' : ''}`}
                  onClick={() => reserve(f.name)}
                  disabled={reserved.includes(f.name)}
                >
                  {reserved.includes(f.name) ? '✅ Reserved!' : 'Reserve Now'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-emoji">🍽️</div>
            <h3>No food found</h3>
            <p>Try a different filter or search term</p>
          </div>
        )}
      </div>
    </div>
  );
}