import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Predict from './pages/Predict'
import Result from './pages/Result'
import Chatbot from './pages/Chatbot'
import Analytics from './pages/Analytics'
import History from './pages/History'
import Weather from './pages/Weather'
import CropLibrary from './pages/CropLibrary'
import FarmingTips from './pages/FarmingTips'
import Login from './pages/Login'

// Header component with login/profile button
const TopHeader = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const logged = localStorage.getItem('loggedIn') === 'true';
    setIsLoggedIn(logged);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  const headerStyle = {
    background: 'rgba(10,22,40,0.95)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    padding: '12px 20px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyle = {
    color: '#a8ff3e',
    fontWeight: 'bold',
    fontSize: '18px',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const loginButtonStyle = {
    padding: '8px 16px',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '20px',
    color: '#a8ff3e',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s'
  };

  const profileStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const logoutButtonStyle = {
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    color: '#ff6b6b',
    padding: '6px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '12px'
  };

  return (
    <div style={headerStyle}>
      <NavLink to="/" style={logoStyle}>
        <span>🌿</span> AgroYield
      </NavLink>
      <div style={profileStyle}>
        {isLoggedIn ? (
          <>
            <span style={{ color: 'white', fontSize: '14px' }}>👤 Farmer</span>
            <button onClick={handleLogout} style={logoutButtonStyle}>
              ⬡ Logout
            </button>
          </>
        ) : (
          <button onClick={() => navigate('/login')} style={loginButtonStyle}>
            Login
          </button>
        )}
      </div>
    </div>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowSplash(false), 2000);
  }, []);

  if (showSplash) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)',
        color: 'white',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🌿</div>
          <h1 style={{ fontSize: '2.5rem', color: '#a8ff3e', margin: '0 0 8px 0' }}>AgroYield</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>AI-Powered Farming Intelligence</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <header style={{
          background: 'rgba(10,22,40,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          padding: '12px 20px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <a href="/" style={{
            color: '#a8ff3e',
            fontWeight: 'bold',
            fontSize: '18px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>🌿</span> AgroYield
          </a>
          {(() => {
            const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
            if (isLoggedIn) {
              return (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'white', fontSize: '14px' }}>👤 Farmer</span>
                  <button 
                    onClick={() => {
                      localStorage.clear();
                      window.location.reload();
                    }} 
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      border: 'none',
                      color: '#ff6b6b',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    ⬡ Logout
                  </button>
                </div>
              );
            } else {
              return (
                <button 
                  onClick={() => window.location.href = '/login'} 
                  style={{
                    padding: '8px 16px',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '20px',
                    color: '#a8ff3e',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  👤 Login
                </button>
              );
            }
          })()}
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/result" element={<Result />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/history" element={<History />} />
            <Route path="/crops" element={<CropLibrary />} />
            <Route path="/tips" element={<FarmingTips />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="*" element={<Home />} />




          </Routes>
        </main>

        <nav className="bottom-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} end>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>Home</span>
          </NavLink>
          <NavLink to="/weather" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 19l1-7H4l4-6h6l1 7h-5l1 7z"/>
              <path d="M11 6h6l1 7h-5"/>
            </svg>
            <span>Weather</span>
          </NavLink>
          <NavLink to="/predict" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <span>Predict</span>
          </NavLink>
          <NavLink to="/chatbot" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>Chat</span>
          </NavLink>
          <NavLink to="/analytics" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            <span>Analytics</span>
          </NavLink>
        </nav>
      </div>
    </BrowserRouter>
  )
}

export default App
