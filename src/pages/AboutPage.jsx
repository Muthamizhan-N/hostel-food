import PageHeader from '../components/PageHeader';
import { systemInfo } from '../data/mockData';
import '../styles/about.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <PageHeader 
        tag="Project Documentation"
        title="About The System"
        subtitle="Learn about the core objective, resident student advantages, hostel administration benefits, and overall system workflow."
      />

      <div className="app-container">
        {/* Objective */}
        <div className="about-section">
          <h2>🎯 Project Objective</h2>
          <p>{systemInfo.objective}</p>
        </div>

        {/* Benefits Grid */}
        <div className="benefits-grid">
          {/* Student Benefits */}
          <div className="benefit-card">
            <h3 className="benefit-title">🎓 Student Benefits</h3>
            <ul className="benefit-list">
              {systemInfo.studentBenefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>

          {/* Hostel Benefits */}
          <div className="benefit-card">
            <h3 className="benefit-title">🏢 Hostel Administration Benefits</h3>
            <ul className="benefit-list">
              {systemInfo.hostelBenefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* System Workflow */}
        <div className="about-section">
          <h2>🔄 System Workflow</h2>
          <p>The system operates in a transparent cycle connecting daily food serving with continuous student input:</p>

          <div className="workflow-detail-grid">
            {systemInfo.workflowSteps.map((step) => (
              <div className="workflow-detail-step" key={step.step}>
                <div className="number">0{step.step}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
