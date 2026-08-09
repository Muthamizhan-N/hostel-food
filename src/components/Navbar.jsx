import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('hostel-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hostel-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="app-container navbar-container">
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="brand-icon">🥣</div>
          <div className="brand-text">
            <span className="brand-title">Hostel Mess Direct</span>
            <span className="brand-subtitle">Transparency & Suggestion System</span>
          </div>
        </NavLink>

        <button 
          className="mobile-toggle" 
          onClick={toggleMenu} 
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? '✕' : '☰'}
        </button>

        <nav>
          <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
            {/* Theme Toggle Icon Button next to Home */}
            <li className="theme-toggle-li">
              <button 
                type="button" 
                className="theme-icon-btn" 
                onClick={toggleTheme} 
                title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
                aria-label="Toggle Light / Dark Theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            </li>

            <li>
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/complaints" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Complaints
              </NavLink>
            </li>
            <li>
              <NavLink to="/suggestions" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Suggestions
              </NavLink>
            </li>
            <li>
              <NavLink to="/fees" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Monthly Fees
              </NavLink>
            </li>
            <li>
              <NavLink to="/transparency" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Transparency
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
