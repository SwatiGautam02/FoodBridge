import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapView.css';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createIcon = (color) => L.divIcon({
  className: '',
  html: `<div style="
    width:36px;height:36px;
    background:${color};
    border-radius:50% 50% 50% 0;
    transform:rotate(-45deg);
    border:3px solid white;
    box-shadow:0 4px 12px rgba(0,0,0,0.2);
  "></div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

const donorIcon = createIcon('#22c882');
const urgentIcon = createIcon('#f59e0b');

const foodLocations = [
  { id: 1, name: 'Sharma Restaurant', food: 'Dal Makhani + Rice', qty: '20 portions', expiry: '3 hrs', lat: 28.6139, lng: 77.2090, city: 'Delhi', urgent: false },
  { id: 2, name: 'City Bakery', food: 'Fresh Bread & Pastries', qty: '15 items', expiry: '5 hrs', lat: 19.0760, lng: 72.8777, city: 'Mumbai', urgent: false },
  { id: 3, name: 'Home Kitchen', food: 'Veg Biryani', qty: '8 portions', expiry: '1 hr', lat: 12.9716, lng: 77.5946, city: 'Bangalore', urgent: true },
  { id: 4, name: 'Annapurna Tiffins', food: 'Tiffin Meals', qty: '30 boxes', expiry: '4 hrs', lat: 28.7041, lng: 77.1025, city: 'Delhi', urgent: false },
  { id: 5, name: 'Hotel Sagar', food: 'Paneer Butter Masala', qty: '12 portions', expiry: '6 hrs', lat: 18.5204, lng: 73.8567, city: 'Pune', urgent: false },
  { id: 6, name: 'Fresh & Fruity Cafe', food: 'Fruit Salad Bowls', qty: '10 bowls', expiry: '45 min', lat: 19.0596, lng: 72.8295, city: 'Mumbai', urgent: true },
  { id: 7, name: 'Raj Sweets', food: 'Samosas & Snacks', qty: '50 pieces', expiry: '3 hrs', lat: 26.9124, lng: 75.7873, city: 'Jaipur', urgent: false },
  { id: 8, name: 'Udupi Bhavan', food: 'South Indian Thali', qty: '25 plates', expiry: '2 hrs', lat: 17.3850, lng: 78.4867, city: 'Hyderabad', urgent: true },
];

export default function MapView() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = foodLocations.filter(f =>
    filter === 'all' ? true : filter === 'urgent' ? f.urgent : !f.urgent
  );

  return (
    <div className="mapview page">
      <div className="map-header">
        <div className="map-header-inner">
          <div>
            <div className="badge" style={{ marginBottom: 10 }}>🗺️ Live Map</div>
            <h1 className="map-title">Food Available Near You</h1>
            <p className="map-sub">Find surplus food donations across India in real-time</p>
          </div>
          <div className="map-filters">
            {['all', 'available', 'urgent'].map(f => (
              <button
                key={f}
                className={`map-filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? '🗺 All' : f === 'urgent' ? '⚡ Urgent' : '✅ Available'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="map-body">
        {/* Sidebar */}
        <div className="map-sidebar">
          <p className="sidebar-count">{filtered.length} donations found</p>
          <div className="sidebar-list">
            {filtered.map(f => (
              <div
                className={`sidebar-card ${selected?.id === f.id ? 'active' : ''} ${f.urgent ? 'urgent' : ''}`}
                key={f.id}
                onClick={() => setSelected(f)}
              >
                {f.urgent && <span className="urgent-tag">⚡ Urgent</span>}
                <h4 className="sc-food">{f.food}</h4>
                <p className="sc-donor">by {f.name}</p>
                <div className="sc-meta">
                  <span>📍 {f.city}</span>
                  <span>⏱ {f.expiry} left</span>
                  <span>📦 {f.qty}</span>
                </div>
                <button className="btn-primary sc-btn">Reserve</button>
              </div>
            ))}
          </div>
        </div>

        {/* Map */}
        <div className="map-container">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            style={{ width: '100%', height: '100%' }}
            zoomControl={true}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            {filtered.map(f => (
              <Marker
                key={f.id}
                position={[f.lat, f.lng]}
                icon={f.urgent ? urgentIcon : donorIcon}
                eventHandlers={{ click: () => setSelected(f) }}
              >
                <Popup>
                  <div className="map-popup">
                    <h4>{f.food}</h4>
                    <p>by {f.name}</p>
                    <p>📦 {f.qty} · ⏱ {f.expiry} left</p>
                    {f.urgent && <span style={{color:'#f59e0b', fontWeight:600}}>⚡ Urgent!</span>}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Legend */}
          <div className="map-legend">
            <div className="legend-item">
              <span className="legend-dot available"></span>
              Available
            </div>
            <div className="legend-item">
              <span className="legend-dot urgent"></span>
              Urgent
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}