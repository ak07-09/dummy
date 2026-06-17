import { useState } from 'react';
import { Calendar, Bell, Wallet, CreditCard, ShieldCheck, TrendingUp, AlertCircle, Star } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Budget.css';

const Budget = () => {
  const pieData = [
    { name: 'Travel', value: 2000, color: '#9d4edd' },
    { name: 'Hotel', value: 3000, color: '#ff4d6d' },
    { name: 'Food', value: 1500, color: '#ff9f1c' },
    { name: 'Activities', value: 1000, color: '#3a86ff' },
  ];

  const barData = [
    { name: 'Travel', value: 2000, color: 'url(#colorTravel)' },
    { name: 'Hotel', value: 3000, color: 'url(#colorHotel)' },
    { name: 'Food', value: 1500, color: 'url(#colorFood)' },
    { name: 'Activities', value: 1000, color: 'url(#colorActivities)' },
  ];

  return (
    <div className="budget-container animate-fade-in">
      <div className="budget-header">
        <div>
          <h2>Smart Budget Analysis</h2>
          <p>Track, analyze and optimize your expenses</p>
        </div>
        <div className="header-actions">
          <div className="date-picker glass-panel">
            <Calendar size={16} />
            <span>May 20 – May 26, 2024</span>
          </div>
          <button className="icon-btn"><Bell size={18} /></button>
          <div className="user-profile-sm">
            <img src="https://i.pravatar.cc/100?img=11" alt="Arjun" />
            <div className="user-info">
              <span className="name">Arjun Sharma</span>
            </div>
          </div>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card glass-card">
          <div className="card-icon" style={{ background: 'rgba(157, 78, 221, 0.1)', color: '#9d4edd' }}><Wallet /></div>
          <div className="card-info">
            <span className="lbl">Total Budget</span>
            <h3>₹7,500</h3>
            <span className="sub">This Trip</span>
          </div>
        </div>
        <div className="summary-card glass-card">
          <div className="card-icon" style={{ background: 'rgba(255, 77, 109, 0.1)', color: '#ff4d6d' }}><CreditCard /></div>
          <div className="card-info">
            <span className="lbl">Total Spent</span>
            <h3>₹7,500</h3>
            <span className="sub">100% of budget</span>
          </div>
        </div>
        <div className="summary-card glass-card">
          <div className="card-icon" style={{ background: 'rgba(58, 134, 255, 0.1)', color: '#3a86ff' }}><Wallet /></div>
          <div className="card-info">
            <span className="lbl">Remaining</span>
            <h3>₹0</h3>
            <span className="sub">0% of budget</span>
          </div>
        </div>
        <div className="summary-card glass-card">
          <div className="card-icon" style={{ background: 'rgba(6, 214, 160, 0.1)', color: '#06d6a0' }}><ShieldCheck /></div>
          <div className="card-info">
            <span className="lbl">Status</span>
            <div className="badge success" style={{ display: 'inline-block', marginTop: '4px' }}>Within Budget</div>
            <span className="sub" style={{ marginTop: '4px' }}>Great job! 🎉</span>
          </div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card glass-panel">
          <div className="chart-header">
            <h3>Expense Breakdown</h3>
            <select className="chart-select"><option>By Category</option></select>
          </div>
          <div className="pie-chart-container">
            <ResponsiveContainer width="50%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-panel-solid)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="legend">
              {pieData.map((item, idx) => (
                <div key={idx} className="legend-item">
                  <div className="legend-color" style={{ background: item.color }}></div>
                  <span className="legend-name">{item.name}</span>
                  <span className="legend-val">₹{item.value}</span>
                  <span className="legend-pct">{(item.value / 75).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-footer">
            <AlertCircle size={16} /> Your highest expense is <span className="highlight-pink">Hotel</span> at 40% of total budget.
          </div>
        </div>

        <div className="chart-card glass-panel">
          <div className="chart-header">
            <h3>Expenses Overview</h3>
            <select className="chart-select"><option>Bar Chart</option></select>
          </div>
          <div className="bar-chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTravel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c77dff" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#7b2cbf" stopOpacity={1}/>
                  </linearGradient>
                  <linearGradient id="colorHotel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff758f" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#c9184a" stopOpacity={1}/>
                  </linearGradient>
                  <linearGradient id="colorFood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffb703" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#fb8500" stopOpacity={1}/>
                  </linearGradient>
                  <linearGradient id="colorActivities" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4cc9f0" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#4361ee" stopOpacity={1}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} dx={-10} tickFormatter={(val) => `₹${val/1000}K`} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--bg-panel-solid)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-footer">
            <AlertCircle size={16} /> You've spent <span className="highlight-pink">₹7,500</span> out of <span className="highlight-pink">₹7,500</span> budgeted for this trip.
          </div>
        </div>
      </div>

      <div className="bottom-row">
        <div className="details-card glass-panel">
          <h3>Category Details</h3>
          <table className="details-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Budgeted</th>
                <th>Spent</th>
                <th>Percentage</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {pieData.map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="cat-cell">
                      <span className="cat-color" style={{ background: item.color }}></span>
                      {item.name}
                    </div>
                  </td>
                  <td>₹{item.value}</td>
                  <td>₹{item.value}</td>
                  <td>
                    <div className="progress-bar-container">
                      <div className="progress-bar" style={{ width: '100%', background: item.color }}></div>
                    </div>
                    <span className="pct-text">100%</span>
                  </td>
                  <td><span className="status-text success">Within Budget</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="insights-card glass-panel">
          <h3>💡 Insights</h3>
          <div className="insights-list">
            <div className="insight-item">
              <div className="icon-wrapper" style={{ background: 'rgba(6, 214, 160, 0.1)', color: '#06d6a0' }}><TrendingUp size={20} /></div>
              <div>
                <h4>You stayed within your budget. Well done!</h4>
                <p>Keep planning ahead to maintain this streak.</p>
              </div>
            </div>
            
            <div className="insight-item">
              <div className="icon-wrapper" style={{ background: 'rgba(58, 134, 255, 0.1)', color: '#3a86ff' }}><AlertCircle size={20} /></div>
              <div>
                <h4>Hotel expenses make up 40% of your total budget.</h4>
                <p>Consider alternatives to save more on accommodation.</p>
              </div>
            </div>

            <div className="insight-item">
              <div className="icon-wrapper" style={{ background: 'rgba(157, 78, 221, 0.1)', color: '#9d4edd' }}><Star size={20} /></div>
              <div>
                <h4>Great job tracking your expenses consistently!</h4>
                <p>You're building excellent financial habits.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budget;
