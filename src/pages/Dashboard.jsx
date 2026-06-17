import { useState } from 'react';
import { MapPin, Calendar, DollarSign, Sparkles, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState(['Beach', 'Nature']);

  const interests = [
    { name: 'Beach', icon: '🏖️', desc: 'Relax on stunning beaches' },
    { name: 'Adventure', icon: '⛰️', desc: 'Thrilling activities' },
    { name: 'Spiritual', icon: '🧘', desc: 'Find peace' },
    { name: 'Heritage', icon: '🏛️', desc: 'Historical sites' },
    { name: 'Nature', icon: '🍃', desc: 'Immerse in nature' },
    { name: 'City', icon: '🏙️', desc: 'Vibrant cities' },
    { name: 'Romantic', icon: '💖', desc: 'Perfect getaways' },
    { name: 'Budget', icon: '💰', desc: 'Amazing experiences' },
  ];

  const suggestions = [
    { name: 'Bali, Indonesia', days: 5, budget: 'Budget Friendly', rating: 4.8, price: 650, img: '🏖️', type: 'Beach' },
    { name: 'Swiss Alps', days: 7, budget: 'Moderate', rating: 4.9, price: 1250, img: '⛰️', type: 'Adventure' },
    { name: 'Rishikesh, India', days: 4, budget: 'Budget Friendly', rating: 4.7, price: 420, img: '🧘', type: 'Spiritual' },
    { name: 'Dubai, UAE', days: 5, budget: 'Luxury', rating: 4.8, price: 1150, img: '🏙️', type: 'City' },
  ];

  const toggleInterest = (name) => {
    setSelectedInterests(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const handlePlanTrip = () => {
    navigate('/itinerary');
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h2>Plan Your Perfect Trip</h2>
          <p>Tell us your preferences and let AI craft the perfect journey for you.</p>
        </div>
        <div className="header-actions">
          <button className="ai-mode-btn"><Sparkles size={16}/> AI Mode <span className="toggle-on">ON</span></button>
          <div className="user-avatar">A</div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="plan-form glass-card">
          <div className="form-group">
            <label>Source</label>
            <div className="input-wrapper">
              <MapPin className="input-icon" size={18} />
              <input type="text" placeholder="Enter your departure city" defaultValue="New Delhi" />
              <div className="target-icon">🎯</div>
            </div>
          </div>

          <div className="form-group">
            <label>Destination</label>
            <div className="input-wrapper">
              <MapPin className="input-icon" size={18} />
              <input type="text" placeholder="Enter your dream destination" defaultValue="Goa" />
              <div className="target-icon">🎯</div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Days</label>
              <div className="input-wrapper">
                <Calendar className="input-icon" size={18} />
                <select defaultValue="3">
                  <option value="1">1 Day</option>
                  <option value="2">2 Days</option>
                  <option value="3">3 Days</option>
                  <option value="4">4 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">1 Week</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Budget</label>
              <div className="input-wrapper">
                <DollarSign className="input-icon" size={18} />
                <select defaultValue="8000">
                  <option value="5000">₹5,000</option>
                  <option value="8000">₹8,000</option>
                  <option value="15000">₹15,000</option>
                  <option value="30000">₹30,000+</option>
                </select>
              </div>
            </div>
          </div>

          <div className="interests-section">
            <label>What interests you?</label>
            <div className="interest-chips">
              {['Beach 🌊', 'Adventure ⛰️', 'Spiritual 🧘', 'Heritage 🏛️', 'Nature 🍃', 'City Life 🏙️', 'Romantic 💖', 'Budget 💰'].map((int, i) => (
                <div 
                  key={i} 
                  className={`chip ${selectedInterests.some(s => int.includes(s)) ? 'active' : ''}`}
                >
                  {int}
                </div>
              ))}
              <div className="chip add-more">+ Add more</div>
            </div>
          </div>

          <button className="btn-primary plan-btn" onClick={handlePlanTrip}>
            <Sparkles size={18} /> Plan My Trip
          </button>
          
          <div className="safe-badge">
            <span className="check">✓</span> Your data is 100% safe and secure
          </div>
        </div>

        <div className="dashboard-right">
          <div className="travel-types">
            <h3>Travel Type</h3>
            <p className="subtitle">Choose the type of experience you're looking for</p>
            <div className="type-grid">
              {interests.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`type-card glass-card ${selectedInterests.includes(item.name) ? 'active' : ''}`}
                  onClick={() => toggleInterest(item.name)}
                >
                  <div className="type-icon">{item.icon}</div>
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="smart-suggestions">
            <div className="section-header">
              <h3><Sparkles size={18} className="text-gradient" /> Smart Suggestions</h3>
              <button className="btn-outline view-all">View All →</button>
            </div>
            <p className="subtitle">AI-curated ideas based on your preferences</p>
            
            <div className="suggestion-cards">
              {suggestions.map((s, idx) => (
                <div key={idx} className="suggestion-card glass-card">
                  <div className="card-img-placeholder">
                    <span className="emoji-large">{s.img}</span>
                    <Heart className="heart-icon" size={18} />
                    <div className="badge type-badge">{s.type}</div>
                  </div>
                  <div className="card-info">
                    <h4>{s.name}</h4>
                    <p className="meta">{s.days} Days | {s.budget}</p>
                    <div className="card-footer">
                      <span className="rating">★ {s.rating}</span>
                      <span className="price">${s.price} <span>/person</span></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
