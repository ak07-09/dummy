import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Itinerary from './pages/Itinerary';
import ChatAssistant from './pages/ChatAssistant';
import Budget from './pages/Budget';
import Placeholder from './pages/Placeholder';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes (wrapped in a layout with Sidebar) */}
        <Route path="/*" element={
          <div className="app-container" style={{ display: 'flex' }}>
            <Sidebar />
            <main className="main-content" style={{ flex: 1, padding: '24px', overflowY: 'auto', height: '100vh' }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/itinerary" element={<Itinerary />} />
                <Route path="/chat" element={<ChatAssistant />} />
                <Route path="/budget" element={<Budget />} />
                <Route path="/bookings" element={<Placeholder />} />
                <Route path="/favorites" element={<Placeholder />} />
                <Route path="/profile" element={<Placeholder />} />
                <Route path="/settings" element={<Placeholder />} />
              </Routes>
            </main>
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App;
