import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { initialSuggestions } from '../data/mockData';
import { formatDate } from '../utils/formatters';
import '../styles/suggestions.css';

const SuggestionPage = () => {
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [currentFood, setCurrentFood] = useState('');
  const [suggestedFood, setSuggestedFood] = useState('');
  const [reason, setReason] = useState('');
  const [costImpact, setCostImpact] = useState('Same Cost');
  const [successMessage, setSuccessMessage] = useState('');

  const costOptions = ['Same Cost', 'Lower Cost', 'Slightly Higher Cost'];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!currentFood.trim() || !suggestedFood.trim() || !reason.trim()) {
      return;
    }

    const newSuggestion = {
      id: `SUG-${Date.now().toString().slice(-4)}`,
      currentFood: currentFood.trim(),
      suggestedFood: suggestedFood.trim(),
      reason: reason.trim(),
      costImpact: costImpact,
      date: new Date().toISOString().split('T')[0],
      status: 'Proposed'
    };

    setSuggestions([newSuggestion, ...suggestions]);
    setCurrentFood('');
    setSuggestedFood('');
    setReason('');
    setCostImpact('Same Cost');
    setSuccessMessage('Your food replacement suggestion has been registered for evaluation.');

    setTimeout(() => {
      setSuccessMessage('');
    }, 5000);
  };

  return (
    <div className="suggestion-page">
      <PageHeader 
        tag="Student Voice"
        title="Suggest Food Replacement"
        subtitle="Recommend alternative dishes with similar or lower cost to optimize the hostel menu based on student preferences."
      />

      <div className="app-container">
        {successMessage && (
          <div className="alert-success">
            <span>✨</span> {successMessage}
          </div>
        )}

        <div className="suggestion-layout">
          {/* Suggestion Form */}
          <div className="form-card">
            <h2 className="form-title">💡 Food Suggestion Form</h2>
            <p className="form-subtitle">Propose replacement dishes with transparent cost estimates.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="currentFood">Current Food Item *</label>
                <input 
                  type="text" 
                  id="currentFood"
                  className="form-input"
                  placeholder="e.g. Pongal, Muttaikosh Poriyal"
                  value={currentFood}
                  onChange={(e) => setCurrentFood(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="suggestedFood">Suggested Replacement Food *</label>
                <input 
                  type="text" 
                  id="suggestedFood"
                  className="form-input"
                  placeholder="e.g. Upma & Chutney, Aloo Gobi"
                  value={suggestedFood}
                  onChange={(e) => setSuggestedFood(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reason">Reason for Suggestion *</label>
                <textarea 
                  id="reason"
                  className="form-textarea"
                  placeholder="Explain why students prefer this replacement (e.g. Students prefer Upma before morning lectures)..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Cost Impact Option *</label>
                <div className="cost-impact-options">
                  {costOptions.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={`cost-option-btn ${costImpact === option ? 'selected' : ''}`}
                      onClick={() => setCostImpact(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Submit Replacement Suggestion
              </button>
            </form>
          </div>

          {/* List of Previous Suggestions */}
          <div className="complaints-list-container">
            <div className="list-header">
              <h2>Previous Suggestions Log</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Total Recorded: {suggestions.length}
              </span>
            </div>

            {suggestions.map((item) => (
              <div className="suggestion-card" key={item.id}>
                <div className="suggestion-header">
                  <div className="replacement-flow">
                    <span className="old-dish">{item.currentFood}</span>
                    <span className="arrow-icon">➔</span>
                    <span className="new-dish">{item.suggestedFood}</span>
                  </div>
                  <Badge type={item.status}>{item.status}</Badge>
                </div>

                <div className="suggestion-meta">
                  <span>ID: {item.id}</span>
                  <span>•</span>
                  <span>Submitted: {formatDate(item.date)}</span>
                </div>

                <p className="suggestion-reason">"{item.reason}"</p>

                <div className="suggestion-footer-badges">
                  <Badge type={item.costImpact === 'Same Cost' ? 'emerald' : item.costImpact === 'Lower Cost' ? 'blue' : 'amber'}>
                    💰 {item.costImpact}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuggestionPage;
