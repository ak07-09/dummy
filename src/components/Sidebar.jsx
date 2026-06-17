import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  Briefcase, 
  PieChart, 
  Sparkles, 
  Heart, 
  User, 
  Settings,
  Crown
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Itinerary', path: '/itinerary', icon: <Map size={20} /> },
    { name: 'Bookings', path: '/bookings', icon: <Briefcase size={20} /> },
    { name: 'Budget', path: '/budget', icon: <PieChart size={20} /> },
    { name: 'AI Assistant', path: '/chat', icon: <Sparkles size={20} /> },
    { name: 'Favorites', path: '/favorites', icon: <Heart size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-container">
          <Sparkles className="logo-icon" size={24} color="var(--primary)" />
          <span className="logo-text">Manzil</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive && item.path !== '#' ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {/* Premium option removed */}
      </div>
    </aside>
  );
};

export default Sidebar;
