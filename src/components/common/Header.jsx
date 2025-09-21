import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  
  // Check if user is logged in
  const auth = JSON.parse(localStorage.getItem('auth') || '{}');
  const isLoggedIn = !!auth.sessionId;

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h2>SmartTransport</h2>
          </div>
          <nav className="nav">
            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                className="nav-link logout-btn"
              >
                Logout
              </button>
            ) : (
              <button 
                onClick={() => navigate('/login')}
                className="nav-link login-btn"
              >
                Login
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;