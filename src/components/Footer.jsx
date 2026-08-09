import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="app-container">
        <div className="footer-grid">
          <div className="footer-info">
            <div className="footer-logo">
              <span>🥣</span> Hostel Mess Direct
            </div>
            <p>
              Dedicated transparency and student suggestion portal for hostel food management, mess billing tracking, and constructive culinary feedback.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/menu">Hostel Menu</Link></li>
              <li><Link to="/complaints">Food Complaints</Link></li>
              <li><Link to="/suggestions">Food Suggestions</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Transparency</h4>
            <ul className="footer-links">
              <li><Link to="/fees">Monthly Mess Fees</Link></li>
              <li><Link to="/transparency">Public Audit Log</Link></li>
              <li><Link to="/about">About System</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Hostel Food Transparency & Student Suggestion System.</p>
          <p>Built for Hostel Residents & Student Welfare</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
