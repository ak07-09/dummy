import { useState } from 'react';
import { Send, Paperclip, Sparkles, Calendar, Users, Bus, CheckCircle2 } from 'lucide-react';
import './ChatAssistant.css';

const ChatAssistant = () => {
  const [input, setInput] = useState('');
  
  // Dummy messages to match the reference UI
  const messages = [
    {
      type: 'user',
      text: 'Plan Goa trip under ₹10,000 for 3 days',
      time: '10:30 AM'
    },
    {
      type: 'ai',
      component: true,
      time: '10:30 AM'
    }
  ];

  return (
    <div className="chat-page-container animate-fade-in">
      <div className="chat-main">
        <div className="chat-header">
          <h2>👋 Hi Wanderer!</h2>
          <p>Where do you want to explore today?</p>
        </div>

        <div className="messages-area">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message-row ${msg.type}`}>
              {msg.type === 'ai' && (
                <div className="message-avatar ai">
                  <Sparkles size={16} color="white" />
                </div>
              )}
              
              <div className="message-content">
                {msg.component ? (
                  <div className="ai-plan-card glass-panel">
                    <div className="ai-plan-header">
                      <h4>Here's your 3-day Goa trip plan under ₹10,000 ✨</h4>
                      <p>A budget-friendly itinerary with the best experiences!</p>
                    </div>
                    
                    <div className="ai-day-rows">
                      <div className="ai-day-row">
                        <div className="icon-box"><span className="emoji">🌅</span></div>
                        <div className="day-info">
                          <h5>Day 1: Arrival & North Goa</h5>
                          <ul>
                            <li>Arrive in Goa (Bus recommended)</li>
                            <li>Check-in at Hostel in Anjuna</li>
                            <li>Explore Anjuna Beach & Vagator Beach</li>
                            <li>Sunset at Chapora Fort</li>
                          </ul>
                        </div>
                        <div className="day-cost">₹1,800</div>
                      </div>
                      
                      <div className="ai-day-row">
                        <div className="icon-box"><span className="emoji">🌴</span></div>
                        <div className="day-info">
                          <h5>Day 2: South Goa Exploration</h5>
                          <ul>
                            <li>Visit Basilica of Bom Jesus</li>
                            <li>Relax at Palolem Beach</li>
                            <li>Kayaking / Beach activities</li>
                            <li>Dinner at a local shack</li>
                          </ul>
                        </div>
                        <div className="day-cost">₹2,500</div>
                      </div>

                      <div className="ai-day-row">
                        <div className="icon-box"><span className="emoji">📸</span></div>
                        <div className="day-info">
                          <h5>Day 3: Local Vibes & Departure</h5>
                          <ul>
                            <li>Visit Mapusa Market</li>
                            <li>Explore Panjim</li>
                            <li>Buy souvenirs & local bites</li>
                            <li>Return journey</li>
                          </ul>
                        </div>
                        <div className="day-cost">₹1,200</div>
                      </div>
                    </div>

                    <div className="ai-plan-footer">
                      <div className="total-est">
                        <span className="lbl">Total Estimated Cost</span>
                        <span className="sub">(Per Person)</span>
                      </div>
                      <div className="total-val">
                        <span className="amt">₹5,500</span>
                        <span className="badge success">Under Budget! 🎉</span>
                      </div>
                    </div>
                    <div className="disclaimer">
                      💡 Costs are estimated based on budget travel. Prices may vary.
                    </div>
                  </div>
                ) : (
                  <div className="text-bubble">{msg.text}</div>
                )}
                {msg.type === 'user' && <div className="msg-time">{msg.time} ✓✓</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="chat-input-area">
          <button className="attach-btn"><Paperclip size={20} /></button>
          <input 
            type="text" 
            placeholder="Ask anything about travel..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="send-btn"><Send size={18} /></button>
        </div>
      </div>

      <div className="chat-sidebar glass-panel">
        <h3 className="sidebar-title"><Sparkles size={18} className="text-gradient"/> Smart Suggestions</h3>
        
        <div className="insight-card glass-card">
          <div className="insight-icon"><Calendar size={20} /></div>
          <div className="insight-info">
            <span className="lbl">Best Travel Time</span>
            <h4>Nov - Feb</h4>
            <p>Pleasant weather & perfect for beaches.</p>
          </div>
        </div>

        <div className="insight-card glass-card">
          <div className="insight-icon"><Users size={20} /></div>
          <div className="insight-info">
            <span className="lbl">Crowd Level Prediction</span>
            <h4>Medium</h4>
            <p>Moderate crowd expected during your visit.</p>
            <div className="mini-chart">
              {/* Dummy SVG for the chart shown in reference */}
              <svg viewBox="0 0 100 30" className="sparkline">
                <path d="M0,25 Q10,20 20,25 T40,15 T60,25 T80,5 T100,20" fill="none" stroke="var(--primary)" strokeWidth="2" />
                <path d="M0,25 Q10,20 20,25 T40,15 T60,25 T80,5 T100,20 L100,30 L0,30 Z" fill="url(#grad1)" />
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: 'var(--primary)', stopOpacity: 0.3}} />
                    <stop offset="100%" style={{stopColor: 'var(--primary)', stopOpacity: 0}} />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        <div className="insight-card glass-card">
          <div className="insight-icon"><Bus size={20} /></div>
          <div className="insight-info">
            <span className="lbl">Cheapest Option</span>
            <h4>Bus + Hostel</h4>
            <p>Most affordable way to travel & stay in Goa.</p>
          </div>
        </div>

        <button className="btn-outline view-insights-btn">View more insights →</button>
        
        <div className="ai-verification">
          <CheckCircle2 size={16} />
          <p>All suggestions are AI-generated. Please verify before booking.</p>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
