import { useState } from 'react';
import { ArrowLeft, Share2, MapPin, Calendar, DollarSign, Heart, Map, Sun, Tag, ChevronRight, Edit3, Sparkles, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import './Itinerary.css';

const initialItinerary = [
  {
    id: 'day-1',
    day: 1,
    title: 'Beach Visit & Sunset Point',
    location: 'Calangute Beach, Baga Beach, Sunset Point',
    desc: 'Relax on the golden beaches, try local snacks, and witness a breathtaking sunset.',
    time: '8:00 AM',
    cost: 1500,
    img: '🏖️'
  },
  {
    id: 'day-2',
    day: 2,
    title: 'Fort Aguada & Water Sports',
    location: 'Fort Aguada, Sinquerim Beach',
    desc: 'Explore the historic fort and enjoy thrilling water sports activities.',
    time: '9:00 AM',
    cost: 3000,
    img: '🏰'
  },
  {
    id: 'day-3',
    day: 3,
    title: 'Shopping & Relaxation',
    location: 'Anjuna Flea Market, Local Markets, Spa',
    desc: 'Shop for souvenirs, enjoy local foods, and relax at a spa.',
    time: '10:00 AM',
    cost: 3500,
    img: '🛍️'
  }
];

const Itinerary = () => {
  const [itinerary, setItinerary] = useState(initialItinerary);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const items = Array.from(itinerary);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    // Update day numbers
    const updatedItems = items.map((item, index) => ({
      ...item,
      day: index + 1
    }));
    
    setItinerary(updatedItems);
  };

  const totalCost = itinerary.reduce((sum, item) => sum + item.cost, 0);

  return (
    <div className="itinerary-container animate-fade-in">
      <div className="top-bar">
        <div className="top-left">
          <Link to="/" className="back-btn"><ArrowLeft size={20} /></Link>
          <div>
            <h2>Your Trip Itinerary</h2>
            <p>Here's your personalized travel plan ✨</p>
          </div>
        </div>
        <div className="top-right">
          <button className="btn-outline share-btn"><Share2 size={16} /> Share Trip</button>
          <div className="user-profile">
            <span>Hi, Arjun!</span>
            <div className="avatar">A</div>
          </div>
        </div>
      </div>

      <div className="hero-card glass-card">
        <div className="hero-image" style={{ backgroundImage: "url('/goa_beach.png')" }}></div>
        <div className="hero-details">
          <div className="destination-info">
            <span className="excited-text">🌴 Excited for your trip to</span>
            <h1>Goa</h1>
          </div>
          
          <div className="trip-stats">
            <div className="stat">
              <MapPin size={16} className="text-muted" />
              <div>
                <span className="label">Destination</span>
                <span className="value">Goa</span>
              </div>
            </div>
            <div className="stat">
              <Calendar size={16} className="text-muted" />
              <div>
                <span className="label">Days</span>
                <span className="value">3</span>
              </div>
            </div>
            <div className="stat">
              <DollarSign size={16} className="text-muted" />
              <div>
                <span className="label">Budget</span>
                <span className="value">₹8000</span>
              </div>
            </div>
            <div className="stat">
              <Heart size={16} className="text-muted" />
              <div>
                <span className="label">Interest</span>
                <span className="value">Beach</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="ai-badge">
          <Sparkles size={24} className="text-gradient" />
          <span className="badge-title">AI Optimized</span>
          <span className="badge-desc">Personalized plan crafted just for you</span>
        </div>
      </div>

      <div className="plan-header">
        <div className="plan-title">
          <Calendar size={24} color="var(--primary)" />
          <div>
            <h3>Day-wise Plan</h3>
            <p>A perfect blend of adventure and relaxation</p>
          </div>
        </div>
        <button className="btn-outline view-map"><Map size={16} /> View on Map</button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="itinerary">
          {(provided) => (
            <div 
              className="timeline"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              <div className="timeline-line"></div>
              
              {itinerary.map((item, index) => (
                <Draggable key={item.id} draggableId={item.id} index={index}>
                  {(provided) => (
                    <div 
                      className="timeline-item"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <div className="timeline-marker">
                        <div className="dot"></div>
                      </div>
                      <div className="day-indicator">
                        <span className="day-label">DAY</span>
                        <span className="day-number">{item.day}</span>
                      </div>
                      
                      <div className="activity-card glass-card">
                        <div className="activity-img">
                          <span className="emoji-huge">{item.img}</span>
                        </div>
                        <div className="activity-content">
                          <h4>{item.title}</h4>
                          <p className="location"><MapPin size={14} /> {item.location}</p>
                          <p className="desc">{item.desc}</p>
                        </div>
                        <div className="activity-meta">
                          <div className="meta-item">
                            <Sun size={16} className="text-warning" />
                            <div>
                              <span className="meta-val">{item.time}</span>
                              <span className="meta-lbl">Start Time</span>
                            </div>
                          </div>
                          <div className="meta-item">
                            <Tag size={16} className="text-muted" />
                            <div>
                              <span className="meta-val">₹{item.cost}</span>
                              <span className="meta-lbl">Est. Cost</span>
                            </div>
                          </div>
                        </div>
                        <div className="activity-action">
                          <button className="icon-btn"><ChevronRight size={20} /></button>
                        </div>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <div className="itinerary-footer glass-panel">
        <div className="total-cost">
          <span className="label">Total Estimated Cost</span>
          <span className="value">₹{totalCost}</span>
        </div>
        <div className="footer-stats">
          <div className="f-stat">
            <Calendar size={18} />
            <div>
              <span className="val">3 Days</span>
              <span className="lbl">Duration</span>
            </div>
          </div>
          <div className="f-stat">
            <User size={18} />
            <div>
              <span className="val">1 Person</span>
              <span className="lbl">Travelers</span>
            </div>
          </div>
        </div>
        <button className="btn-outline customize-btn"><Edit3 size={16} /> Customize Trip</button>
      </div>
    </div>
  );
};

export default Itinerary;
