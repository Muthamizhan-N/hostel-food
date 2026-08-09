import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { feeData, menuData, initialComplaints, initialSuggestions, approvedChanges } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';
import '../styles/transparency.css';

const TransparencyPage = () => {
  const totalMenuItems = menuData.breakfast.length + menuData.lunch.length + menuData.dinner.length;

  return (
    <div className="transparency-page">
      <PageHeader 
        tag="Public Audit & Governance"
        title="Hostel Mess Transparency Dashboard"
        subtitle="Open public record showing financial metrics, menu overview, complaint response stats, and recently approved food menu changes."
      />

      <div className="app-container">
        {/* Metric Overview */}
        <div className="transparency-summary-grid">
          <div className="metric-card">
            <div className="metric-icon">💰</div>
            <div className="metric-value">{formatCurrency(feeData.currentMonth.amount)}</div>
            <div className="metric-label">Current Mess Fee</div>
          </div>

          <div className="metric-card">
            <div className="metric-icon">🍱</div>
            <div className="metric-value">{totalMenuItems} Items</div>
            <div className="metric-label">Scheduled Menu Items</div>
          </div>

          <div className="metric-card">
            <div className="metric-icon">⚠️</div>
            <div className="metric-value">{initialComplaints.length}</div>
            <div className="metric-label">Total Complaints Logged</div>
          </div>

          <div className="metric-card">
            <div className="metric-icon">💡</div>
            <div className="metric-value">{initialSuggestions.length}</div>
            <div className="metric-label">Total Suggestions Submitted</div>
          </div>
        </div>

        {/* Recently Approved Food Changes */}
        <div className="approved-changes-card">
          <h2 className="approved-changes-title">✅ Recently Approved Food Changes</h2>
          <p className="approved-changes-subtitle">
            Official menu modifications implemented based on student replacement suggestions and mess committee audits.
          </p>

          <div className="approved-grid">
            {approvedChanges.map((change) => (
              <div className="approved-item" key={change.id}>
                <div>
                  <div className="approved-food-flow">
                    <span className="approved-old">Old Food: {change.oldFood}</span>
                    <span style={{ color: 'var(--accent-emerald)' }}>➔</span>
                    <span className="approved-new">New Food: {change.newFood}</span>
                  </div>
                  <p className="approved-reason">
                    <strong>Reason for Change:</strong> {change.reason}
                  </p>
                </div>

                <div className="approved-meta">
                  <Badge type="emerald">✓ {change.impact}</Badge>
                  <span className="approved-date">Effective: {change.effectiveDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransparencyPage;
