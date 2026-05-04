import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import './Dashboard.css';

const weeklyData = [
  { day: 'Mon', meals: 120, donors: 18 },
  { day: 'Tue', meals: 180, donors: 24 },
  { day: 'Wed', meals: 150, donors: 20 },
  { day: 'Thu', meals: 220, donors: 32 },
  { day: 'Fri', meals: 310, donors: 45 },
  { day: 'Sat', meals: 280, donors: 38 },
  { day: 'Sun', meals: 195, donors: 28 },
];

const cityData = [
  { city: 'Delhi', meals: 820 },
  { city: 'Mumbai', meals: 640 },
  { city: 'Bangalore', meals: 510 },
  { city: 'Pune', meals: 380 },
  { city: 'Jaipur', meals: 290 },
  { city: 'Hyderabad', meals: 220 },
];

const categoryData = [
  { name: 'Restaurant', value: 42, color: '#22c882' },
  { name: 'Home', value: 28, color: '#0a4a35' },
  { name: 'Bakery', value: 18, color: '#f59e0b' },
  { name: 'Cafe', value: 8, color: '#ff8c6b' },
  { name: 'Tiffin', value: 4, color: '#7dd3fc' },
];

const topDonors = [
  { rank: 1, name: 'Sharma Restaurant', city: 'Delhi', meals: 320, badge: '🥇' },
  { rank: 2, name: 'City Bakery', city: 'Mumbai', meals: 280, badge: '🥈' },
  { rank: 3, name: 'Udupi Bhavan', city: 'Bangalore', meals: 240, badge: '🥉' },
  { rank: 4, name: 'Annapurna Tiffins', city: 'Delhi', meals: 195, badge: '⭐' },
  { rank: 5, name: 'Fresh & Fruity Cafe', city: 'Mumbai', meals: 160, badge: '⭐' },
];

const recentActivity = [
  { time: '2 min ago', action: 'Dal Makhani listed', donor: 'Sharma Restaurant', city: 'Delhi', type: 'donate' },
  { time: '8 min ago', action: 'Meal picked up', donor: 'Robin Hood Army', city: 'Mumbai', type: 'rescue' },
  { time: '15 min ago', action: 'Bread & Pastries listed', donor: 'City Bakery', city: 'Pune', type: 'donate' },
  { time: '22 min ago', action: 'Tiffin Meals rescued', donor: 'Annapurna Tiffins', city: 'Delhi', type: 'rescue' },
  { time: '35 min ago', action: 'Veg Biryani listed', donor: 'Home Kitchen', city: 'Bangalore', type: 'donate' },
];

function CountUp({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{count.toLocaleString()}</span>;
}

export default function Dashboard() {
  return (
    <div className="dashboard page">
      {/* Header */}
      <div className="dash-header">
        <div className="dash-header-inner">
          <div>
            <div className="badge" style={{ marginBottom: 10 }}>📊 Live Statistics</div>
            <h1 className="dash-title">Impact Dashboard</h1>
            <p className="dash-sub">Real-time data on food redistributed across India</p>
          </div>
          <div className="dash-live">
            <span className="live-dot"></span>
            Live · Updated just now
          </div>
        </div>
      </div>

      <div className="dash-body">

        {/* Stats Row */}
        <div className="stats-row">
          {[
            { icon: '🍱', label: 'Total Meals Rescued', value: 2847, suffix: '+', color: '#22c882' },
            { icon: '🏪', label: 'Active Donors', value: 183, suffix: '', color: '#0a4a35' },
            { icon: '🤝', label: 'NGO Partners', value: 47, suffix: '', color: '#f59e0b' },
            { icon: '🌆', label: 'Cities Covered', value: 12, suffix: '', color: '#ff8c6b' },
          ].map((s, i) => (
            <div className="dash-stat-card" key={i}>
              <div className="dsc-icon">{s.icon}</div>
              <div className="dsc-num" style={{ color: s.color }}>
                <CountUp target={s.value} />{s.suffix}
              </div>
              <div className="dsc-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="charts-row">
          {/* Weekly Meals Chart */}
          <div className="chart-card big">
            <div className="chart-header">
              <h3 className="chart-title">Weekly Meals Rescued</h3>
              <span className="chart-badge">This Week</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="mealsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c882" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c882" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,74,53,0.08)"/>
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#4a7060' }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fontSize: 12, fill: '#4a7060' }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #c8e8d8', fontSize: 13 }}/>
                <Area type="monotone" dataKey="meals" stroke="#22c882" strokeWidth={2.5} fill="url(#mealsGrad)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category Pie */}
          <div className="chart-card small">
            <div className="chart-header">
              <h3 className="chart-title">Donor Categories</h3>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color}/>
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #c8e8d8', fontSize: 13 }}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-legend">
              {categoryData.map((c, i) => (
                <div className="pie-legend-item" key={i}>
                  <span className="pie-dot" style={{ background: c.color }}></span>
                  <span>{c.name}</span>
                  <span className="pie-val">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="charts-row">
          {/* City Bar Chart */}
          <div className="chart-card medium">
            <div className="chart-header">
              <h3 className="chart-title">Meals by City</h3>
              <span className="chart-badge">All Time</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={cityData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,74,53,0.08)" vertical={false}/>
                <XAxis dataKey="city" tick={{ fontSize: 12, fill: '#4a7060' }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fontSize: 12, fill: '#4a7060' }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #c8e8d8', fontSize: 13 }}/>
                <Bar dataKey="meals" fill="#0a4a35" radius={[6, 6, 0, 0]}>
                  {cityData.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#22c882' : i === 1 ? '#0a4a35' : '#4a7060'} opacity={1 - i * 0.1}/>
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top Donors Leaderboard */}
          <div className="chart-card medium">
            <div className="chart-header">
              <h3 className="chart-title">🏆 Top Donors</h3>
              <span className="chart-badge">This Month</span>
            </div>
            <div className="leaderboard">
              {topDonors.map((d, i) => (
                <div className={`leader-row ${i === 0 ? 'top' : ''}`} key={i}>
                  <span className="leader-badge">{d.badge}</span>
                  <div className="leader-info">
                    <p className="leader-name">{d.name}</p>
                    <p className="leader-city">📍 {d.city}</p>
                  </div>
                  <div className="leader-meals">
                    <span className="leader-num">{d.meals}</span>
                    <span className="leader-unit">meals</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="chart-card full">
          <div className="chart-header">
            <h3 className="chart-title">Recent Activity</h3>
            <span className="live-dot"></span>
          </div>
          <div className="activity-list">
            {recentActivity.map((a, i) => (
              <div className="activity-row" key={i}>
                <div className={`activity-icon ${a.type}`}>
                  {a.type === 'donate' ? '🍱' : '✅'}
                </div>
                <div className="activity-info">
                  <p className="activity-action">{a.action}</p>
                  <p className="activity-donor">{a.donor} · {a.city}</p>
                </div>
                <span className="activity-time">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}