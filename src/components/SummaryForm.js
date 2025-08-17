import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { summaryService } from '../services/api';

const SummaryForm = ({ onSummaryCreated, onError }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    originalTranscript: '',
    customInstruction: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.originalTranscript.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const newSummary = await summaryService.createSummary(formData);
      onSummaryCreated(newSummary);
      navigate(`/summary/${newSummary.id}`);
    } catch (err) {
      setError(err.message);
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTestSummary = async () => {
    setLoading(true);
    setError(null);

    try {
      const testSummary = await summaryService.createTestSummary();
      onSummaryCreated(testSummary);
      navigate(`/summary/${testSummary.id}`);
    } catch (err) {
      setError(err.message);
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Create New Summary</h2>
      
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Summary Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Weekly Team Meeting - March 15"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="originalTranscript">Meeting Transcript *</label>
          <textarea
            id="originalTranscript"
            name="originalTranscript"
            value={formData.originalTranscript}
            onChange={handleChange}
            placeholder="Paste your meeting transcript, call recording transcript, or any text content you want to summarize..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="customInstruction">Custom Instruction (Optional)</label>
          <textarea
            id="customInstruction"
            name="customInstruction"
            value={formData.customInstruction}
            onChange={handleChange}
            placeholder="e.g., 'Summarize in bullet points for executives' or 'Highlight only action items and decisions'"
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn" 
            disabled={loading}
          >
            {loading ? 'Generating Summary...' : 'Generate Summary'}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={handleTestSummary}
            disabled={loading}
          >
            Create Test Summary
          </button>
        </div>
      </form>

      <div className="help-text">
        <h4>Instructions:</h4>
        <ul>
          <li><strong>Title:</strong> Give your summary a descriptive name</li>
          <li><strong>Transcript:</strong> Paste the full text content you want to summarize</li>
          <li><strong>Custom Instruction:</strong> Tell the AI how you want the summary formatted (optional)</li>
          <li>Click "Generate Summary" to create an AI-powered summary</li>
          <li>Use "Create Test Summary" to see a sample summary</li>
        </ul>
      </div>
    </div>
  );
};

export default SummaryForm; 