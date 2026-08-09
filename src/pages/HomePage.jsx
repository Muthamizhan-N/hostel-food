import { Link } from 'react-router-dom';
import { systemInfo } from '../data/mockData';
import '../styles/home.css';

const HomePage = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="app-container">
          <div className="hero-badge">
            <span>✨</span> Hostel Mess Direct Transparency Portal
          </div>
          <h1 className="hero-title">{systemInfo.name}</h1>
          <p className="hero-description">{systemInfo.tagline}</p>
          
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary">
              📋 View Food Menu
            </Link>
            <Link to="/suggestions" className="btn btn-secondary">
              💡 Suggest Food Replacement
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="workflow-section">
        <div className="app-container">
          <div className="section-header">
            <h2 className="section-title">How The System Works</h2>
            <p className="section-subtitle">A straightforward 4-step workflow connecting students and hostel management.</p>
          </div>

          <div className="workflow-grid">
            {systemInfo.workflowSteps.map((step) => (
              <div className="workflow-card" key={step.step}>
                <div className="step-number">0{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {step.step === 1 && <Link to="/menu" className="workflow-link">Check Menu →</Link>}
                {step.step === 2 && <Link to="/complaints" className="workflow-link">Report Issue →</Link>}
                {step.step === 3 && <Link to="/suggestions" className="workflow-link">Propose Dish →</Link>}
                {step.step === 4 && <Link to="/fees" className="workflow-link">View Fees →</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="quick-access-section">
        <div className="app-container">
          <div className="section-header">
            <h2 className="section-title">Quick Access Portals</h2>
            <p className="section-subtitle">Direct access to core hostel mess services.</p>
          </div>

          <div className="quick-grid">
            <Link to="/menu" className="quick-card">
              <div className="quick-icon">🍱</div>
              <h3>Hostel Food Menu</h3>
              <p>Explore today's Breakfast, Lunch, and Dinner offerings with nutrition details and timings.</p>
              <div className="quick-arrow">Open Menu ↗</div>
            </Link>

            <Link to="/complaints" className="quick-card">
              <div className="quick-icon">⚠️</div>
              <h3>Food Complaints</h3>
              <p>Report issues with quality, hygiene, quantity, or taste to mess administration directly.</p>
              <div className="quick-arrow">Submit Complaint ↗</div>
            </Link>

            <Link to="/suggestions" className="quick-card">
              <div className="quick-icon">💡</div>
              <h3>Food Suggestions</h3>
              <p>Propose replacement meals and cost-effective food upgrades based on student preferences.</p>
              <div className="quick-arrow">Propose Dish ↗</div>
            </Link>

            <Link to="/fees" className="quick-card">
              <div className="quick-icon">🧾</div>
              <h3>Monthly Mess Fees</h3>
              <p>Review transparent billing breakdowns for current and previous months plus total semester spend.</p>
              <div className="quick-arrow">View Mess Bill ↗</div>
            </Link>

            <Link to="/transparency" className="quick-card">
              <div className="quick-icon">📊</div>
              <h3>Transparency Log</h3>
              <p>Public audit record showing recently approved food changes, total issues logged, and resolution log.</p>
              <div className="quick-arrow">View Public Log ↗</div>
            </Link>

            <Link to="/about" className="quick-card">
              <div className="quick-icon">ℹ️</div>
              <h3>About System</h3>
              <p>Learn about project objectives, student welfare benefits, and mess governance guidelines.</p>
              <div className="quick-arrow">Read Details ↗</div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
