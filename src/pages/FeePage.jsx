import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { feeData } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';
import '../styles/fees.css';

const FeePage = () => {
  const { currentMonth, previousMonths, totalSemesterSpending, compensationAudit } = feeData;

  return (
    <div className="fee-page">
      <PageHeader 
        tag="Financial Transparency & Value Audit"
        title="Monthly Mess Fee & Meal Value Audit"
        subtitle="Transparent audit comparing your monthly paid mess fee against the actual retail cost of 90 meals served per month."
      />

      <div className="app-container">
        {/* Meal Price vs Fee Compensation Audit Section */}
        <div className="compensation-card">
          <div className="compensation-header">
            <h3 className="compensation-title">
              <span>⚖️</span> Meal Price vs. Paid Fee Compensation Audit
            </h3>
            <Badge type="emerald">✓ 100% Fee Value Justified</Badge>
          </div>

          <div className="compensation-row">
            <div>
              <div className="comp-box-title">Monthly Paid Mess Fee</div>
              <div className="comp-box-val" style={{ color: 'var(--primary)' }}>
                {formatCurrency(compensationAudit.monthlyFeePaid)}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Fixed Student Monthly Charge</span>
            </div>

            <div>
              <div className="comp-box-title">Total 30-Day Meal Value</div>
              <div className="comp-box-val" style={{ color: 'var(--accent-emerald)' }}>
                {formatCurrency(compensationAudit.thirtyDayRetailValue)}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>30 Days × 3 Meals Value ({formatCurrency(160)}/day)</span>
            </div>

            <div>
              <div className="comp-box-title">Effective Per-Meal Cost</div>
              <div className="comp-box-val" style={{ color: 'var(--accent-blue)' }}>
                {formatCurrency(compensationAudit.perMealStudentCost, 2)}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>₹3,000 ÷ 90 Meals Served</span>
            </div>
          </div>

          <div className="comp-benefit-banner">
            💡 <strong>Exact Compensation Calculation:</strong> At a monthly mess fee of <strong>{formatCurrency(compensationAudit.monthlyFeePaid)}</strong>, students pay an effective rate of only <strong>{formatCurrency(compensationAudit.perMealStudentCost, 2)} per meal</strong> for 90 meals (30 days × 3 meals/day). However, the combined retail value of meals served (Breakfast ~₹35, Lunch ~₹65, Dinner ~₹60 = ₹160/day) totals <strong>{formatCurrency(compensationAudit.thirtyDayRetailValue)}</strong>. Hostel institutional bulk procurement saves students <strong>{formatCurrency(compensationAudit.hostelSubsidyBenefit)} extra value</strong> every month!
          </div>
        </div>

        <div className="fees-grid">
          {/* Left Column: Current Billing & Semester Summary */}
          <div>
            <div className="fee-banner-card">
              <div className="fee-banner-header">
                <span className="fee-month-title">Current Billing: {currentMonth.month}</span>
                <Badge type={currentMonth.status}>{currentMonth.status}</Badge>
              </div>

              <div className="fee-amount-display">
                {formatCurrency(currentMonth.amount)}
              </div>
              <p className="fee-due-date">Payment Due Date: {currentMonth.dueDate}</p>

              <h4 className="breakdown-title">Itemized Fee Breakdown</h4>
              <div className="breakdown-list">
                {currentMonth.breakdown.map((item, idx) => (
                  <div className="breakdown-item" key={idx}>
                    <span>{item.item}</span>
                    <span className="breakdown-cost">{formatCurrency(item.cost)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="semester-total-card">
              <h3 className="semester-title">Total Semester Spending</h3>
              <div className="semester-amount">
                {formatCurrency(totalSemesterSpending)}
              </div>
              <p className="semester-subtext">
                ✓ Includes all 4 academic months billed to date.
              </p>
            </div>
          </div>

          {/* Right Column: Previous Month Fees Table */}
          <div className="history-card">
            <h3 className="history-title">Previous Month Mess Billing History</h3>
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Receipt Ref</th>
                </tr>
              </thead>
              <tbody>
                {previousMonths.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600 }}>{item.month}</td>
                    <td>{formatCurrency(item.amount)}</td>
                    <td>
                      <Badge type={item.status}>{item.status}</Badge>
                    </td>
                    <td style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{item.receiptsRef}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeePage;
