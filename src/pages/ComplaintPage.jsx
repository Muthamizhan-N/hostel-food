import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { initialComplaints } from '../data/mockData';
import { formatDate } from '../utils/formatters';
import '../styles/complaints.css';

const ComplaintPage = () => {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [foodItem, setFoodItem] = useState('');
  const [category, setCategory] = useState('Food Quality');
  const [description, setDescription] = useState('');
  const [mediaFiles, setMediaFiles] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  // Track each student's current selected reaction per complaint ID
  // Map of complaintId -> 'agree' | 'neutral' | 'disagree' | null
  const [userReactions, setUserReactions] = useState({});

  const categories = [
    'Food Quality',
    'Quantity Issue',
    'Hygiene Issue',
    'Taste Issue',
    'Other'
  ];

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newMedia = files.map((file) => ({
      name: file.name,
      type: file.type.startsWith('video/') ? 'video' : 'image',
      url: URL.createObjectURL(file)
    }));
    setMediaFiles((prev) => [...prev, ...newMedia]);
  };

  const removeMedia = (index) => {
    setMediaFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit Complaint Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!foodItem.trim() || !description.trim()) {
      return;
    }

    const newComplaint = {
      id: `CMP-${Date.now().toString().slice(-4)}`,
      foodItem: foodItem.trim(),
      category: category,
      description: description.trim(),
      media: mediaFiles.length > 0 ? mediaFiles : [],
      date: new Date().toISOString().split('T')[0],
      status: 'Under Review',
      reactions: {
        agree: 0,
        neutral: 0,
        disagree: 0
      },
      managementResponse: null
    };

    setComplaints([newComplaint, ...complaints]);
    setFoodItem('');
    setCategory('Food Quality');
    setDescription('');
    setMediaFiles([]);
    setSuccessMessage('Your food complaint has been submitted successfully.');

    setTimeout(() => {
      setSuccessMessage('');
    }, 5000);
  };

  // Handle student reaction click
  // Allows 1 reaction per student per complaint, with option to toggle / change reaction later
  const handleReactionClick = (complaintId, reactionType) => {
    const previousReaction = userReactions[complaintId];

    setComplaints((prevComplaints) =>
      prevComplaints.map((item) => {
        if (item.id !== complaintId) return item;

        const currentReactions = {
          agree: item.reactions?.agree || 0,
          neutral: item.reactions?.neutral || 0,
          disagree: item.reactions?.disagree || 0
        };

        // If clicking the currently active reaction button, toggle off (remove reaction)
        if (previousReaction === reactionType) {
          currentReactions[reactionType] = Math.max(0, currentReactions[reactionType] - 1);
        } else {
          // If changing from a previous reaction, decrement previous count
          if (previousReaction) {
            currentReactions[previousReaction] = Math.max(0, currentReactions[previousReaction] - 1);
          }
          // Increment new reaction count
          currentReactions[reactionType] += 1;
        }

        return {
          ...item,
          reactions: currentReactions
        };
      })
    );

    // Update local user reaction state
    setUserReactions((prev) => ({
      ...prev,
      [complaintId]: previousReaction === reactionType ? null : reactionType
    }));
  };

  return (
    <div className="complaint-page">
      <PageHeader 
        tag="Student Feedback & Evidence"
        title="Report Food Complaint & Community Reactions"
        subtitle="Submit feedback on food quality, quantity, hygiene, or taste issues. Community members can react to validate issues."
      />

      <div className="app-container">
        {successMessage && (
          <div className="alert-success">
            <span>✅</span> {successMessage}
          </div>
        )}

        <div className="complaint-layout">
          {/* Complaint Submission Form */}
          <div className="form-card">
            <h2 className="form-title">📝 Complaint Submission Form</h2>
            <p className="form-subtitle">Fill in details and attach image or video proof of the food issue.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="foodItem">Food Item Name *</label>
                <input 
                  type="text" 
                  id="foodItem"
                  className="form-input"
                  placeholder="e.g. Dal Tadka, Puri Bhaji, Chapati"
                  value={foodItem}
                  onChange={(e) => setFoodItem(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="category">Complaint Category *</label>
                <select 
                  id="category"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="description">Detailed Description *</label>
                <textarea 
                  id="description"
                  className="form-textarea"
                  placeholder="Describe the issue clearly (e.g. food temperature, uncooked portion, lack of hygiene)..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>

              {/* Image / Video Attachment Input */}
              <div className="form-group">
                <label className="form-label">Attach Photos or Videos (Proof)</label>
                <label className="file-upload-box">
                  <div className="upload-icon">📷 📹</div>
                  <div className="upload-text">
                    <strong>Click to upload single or multiple images/videos</strong>
                    <br />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      Supports JPG, PNG, MP4, WEBM
                    </span>
                  </div>
                  <input 
                    type="file" 
                    accept="image/*,video/*" 
                    multiple 
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </label>

                {mediaFiles.length > 0 && (
                  <div className="media-preview-row">
                    {mediaFiles.map((file, idx) => (
                      <div className="media-preview-tag" key={idx}>
                        <span>{file.type === 'video' ? '📹' : '📷'} {file.name}</span>
                        <button 
                          type="button" 
                          onClick={() => removeMedia(idx)}
                          style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Submit Complaint with Proof
              </button>
            </form>
          </div>

          {/* List of Complaints */}
          <div className="complaints-list-container">
            <div className="list-header">
              <h2>Complaint Status & Community Feed</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Total Recorded: {complaints.length}
              </span>
            </div>

            {complaints.map((item) => {
              const agreeCount = item.reactions?.agree || 0;
              const neutralCount = item.reactions?.neutral || 0;
              const disagreeCount = item.reactions?.disagree || 0;
              const totalReactions = agreeCount + neutralCount + disagreeCount;
              
              // Agreement Percentage = Agree ÷ Total Reactions × 100
              const agreementPercentage = totalReactions > 0 
                ? Math.round((agreeCount / totalReactions) * 100) 
                : 0;

              const activeReaction = userReactions[item.id];

              return (
                <div className="complaint-card" key={item.id}>
                  <div className="complaint-header">
                    <div>
                      <h3 className="complaint-item-name">{item.foodItem}</h3>
                      <div className="complaint-meta">
                        <span>ID: {item.id}</span>
                        <span>•</span>
                        <span>Submitted: {formatDate(item.date)}</span>
                      </div>
                    </div>
                    <Badge type={item.status}>{item.status}</Badge>
                  </div>
                  
                  <div style={{ marginBottom: '0.5rem' }}>
                    <Badge type="amber">{item.category}</Badge>
                  </div>

                  <p className="complaint-desc">{item.description}</p>

                  {/* Render Media Proof Attachments if any */}
                  {item.media && item.media.length > 0 && (
                    <div className="complaint-attachments">
                      <div className="attachments-label">
                        <span>📎 Attached Proof ({item.media.length}):</span>
                      </div>
                      <div className="attachments-grid">
                        {item.media.map((med, mIdx) => (
                          <div key={mIdx}>
                            {med.url && med.type === 'image' ? (
                              <img src={med.url} alt={med.name} className="attachment-image-thumb" />
                            ) : (
                              <div className="attachment-badge">
                                <span>{med.type === 'video' ? '🎬' : '🖼️'}</span>
                                <span>{med.name}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Student Reaction Section (Required Placement: Below description, above management response) */}
                  <div className="reaction-section">
                    <div className="reaction-header-title">
                      <span>👥 Community Validation & Reactions</span>
                    </div>

                    <div className="reaction-buttons-group">
                      <button
                        type="button"
                        className={`reaction-btn agree-btn ${activeReaction === 'agree' ? 'active' : ''}`}
                        onClick={() => handleReactionClick(item.id, 'agree')}
                        title="I agree with this complaint"
                      >
                        <span className="reaction-icon">👍</span>
                        <span className="reaction-name">Agree</span>
                        <span className="reaction-count">({agreeCount})</span>
                      </button>

                      <button
                        type="button"
                        className={`reaction-btn neutral-btn ${activeReaction === 'neutral' ? 'active' : ''}`}
                        onClick={() => handleReactionClick(item.id, 'neutral')}
                        title="Neutral stance"
                      >
                        <span className="reaction-icon">😐</span>
                        <span className="reaction-name">Neutral</span>
                        <span className="reaction-count">({neutralCount})</span>
                      </button>

                      <button
                        type="button"
                        className={`reaction-btn disagree-btn ${activeReaction === 'disagree' ? 'active' : ''}`}
                        onClick={() => handleReactionClick(item.id, 'disagree')}
                        title="I disagree with this complaint"
                      >
                        <span className="reaction-icon">👎</span>
                        <span className="reaction-name">Disagree</span>
                        <span className="reaction-count">({disagreeCount})</span>
                      </button>
                    </div>

                    {/* Reactions Summary Box */}
                    <div className="reaction-summary-bar">
                      <span className="summary-item">
                        <strong>Total Reactions:</strong> {totalReactions}
                      </span>
                      <span className="summary-divider">•</span>
                      <span className="summary-item">
                        <strong>Agreement Percentage:</strong> {agreementPercentage}%
                      </span>
                    </div>
                  </div>

                  {/* Management Official Response Block if present */}
                  {item.managementResponse && (
                    <div className="management-response-box">
                      <div className="mgmt-title">
                        <span>🛡️ Management Response ({item.managementResponse.responder}):</span>
                      </div>
                      <p className="mgmt-text">"{item.managementResponse.text}"</p>
                      {item.managementResponse.actionTaken && (
                        <div className="mgmt-action-taken">
                          <span>Action Taken:</span> {item.managementResponse.actionTaken}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintPage;
