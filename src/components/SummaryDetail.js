import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { summaryService } from '../services/api';

const SummaryDetail = ({ onSummaryUpdated, onSummaryDeleted, onError }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);
  const [editedSummary, setEditedSummary] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailData, setEmailData] = useState({
    recipientEmails: '',
    subject: '',
    message: ''
  });
  const [sendingEmail, setSendingEmail] = useState(false);

  useEffect(() => {
    loadSummary();
  }, [id]);

  const loadSummary = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await summaryService.getSummaryById(id);
      setSummary(data);
      setEditedSummary(data.editedSummary);
    } catch (err) {
      setError(err.message);
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!editedSummary.trim()) {
      setError('Summary cannot be empty');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const updatedSummary = await summaryService.updateEditedSummary(id, editedSummary);
      setSummary(updatedSummary);
      onSummaryUpdated(updatedSummary);
      setError(null);
    } catch (err) {
      setError(err.message);
      onError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this summary?')) {
      return;
    }

    setDeleting(true);
    try {
      await summaryService.deleteSummary(id);
      onSummaryDeleted(id);
      navigate('/summaries');
    } catch (err) {
      setError(err.message);
      onError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const handleEmailChange = (e) => {
    const { name, value } = e.target;
    setEmailData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleShareEmail = async (e) => {
    e.preventDefault();
    
    if (!emailData.recipientEmails.trim()) {
      setError('Please enter recipient email addresses');
      return;
    }

    setSendingEmail(true);
    setError(null);
    try {
      const emailList = emailData.recipientEmails.split(',').map(email => email.trim());
      const shareData = {
        summaryId: parseInt(id),
        recipientEmails: emailList,
        subject: emailData.subject || `Summary Shared: ${summary.title}`,
        message: emailData.message || 'Please find the attached summary from our recent meeting.'
      };
      
      await summaryService.shareSummary(id, shareData);
      setShowEmailForm(false);
      setEmailData({ recipientEmails: '', subject: '', message: '' });
      alert('Summary shared successfully!');
    } catch (err) {
      setError(err.message);
      onError(err.message);
    } finally {
      setSendingEmail(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading summary...</div>;
  }

  if (error) {
    return (
      <div className="error">
        {error}
        <button className="btn" onClick={() => navigate('/summaries')}>
          Back to Summaries
        </button>
      </div>
    );
  }

  if (!summary) {
    return <div className="error">Summary not found</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="summary-header">
          <h2>{summary.title}</h2>
          <div className="summary-meta">
            <p><strong>Created:</strong> {new Date(summary.createdAt).toLocaleString()}</p>
            <p><strong>Last Updated:</strong> {new Date(summary.updatedAt).toLocaleString()}</p>
          </div>
        </div>

        <div className="summary-section">
          <h3>Custom Instruction</h3>
          <p>{summary.customInstruction || 'None provided'}</p>
        </div>

        <div className="summary-section">
          <h3>Original Transcript</h3>
          <div className="transcript-content">
            {summary.originalTranscript}
          </div>
        </div>

        <div className="summary-section">
          <h3>AI Generated Summary</h3>
          <div className="generated-summary">
            {summary.generatedSummary}
          </div>
        </div>

        <div className="summary-section">
          <h3>Editable Summary</h3>
          <p>You can edit the summary below:</p>
          <textarea
            className="editable-summary"
            value={editedSummary}
            onChange={(e) => setEditedSummary(e.target.value)}
            placeholder="Edit the summary here..."
          />
          <div className="form-actions">
            <button 
              className="btn" 
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="summary-actions">
          <button 
            className="btn btn-secondary" 
            onClick={() => setShowEmailForm(!showEmailForm)}
          >
            {showEmailForm ? 'Hide Email Form' : 'Share via Email'}
          </button>
          <button 
            className="btn btn-danger" 
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Summary'}
          </button>
        </div>

        {showEmailForm && (
          <div className="email-form">
            <h3>Share Summary via Email</h3>
            <form onSubmit={handleShareEmail}>
              <div className="form-group">
                <label htmlFor="recipientEmails">Recipient Email Addresses *</label>
                <input
                  type="text"
                  id="recipientEmails"
                  name="recipientEmails"
                  value={emailData.recipientEmails}
                  onChange={handleEmailChange}
                  placeholder="email1@example.com, email2@example.com"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Email Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={emailData.subject}
                  onChange={handleEmailChange}
                  placeholder={`Summary Shared: ${summary.title}`}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Email Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={emailData.message}
                  onChange={handleEmailChange}
                  placeholder="Please find the attached summary from our recent meeting."
                />
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn"
                  disabled={sendingEmail}
                >
                  {sendingEmail ? 'Sending...' : 'Send Email'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowEmailForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryDetail; 