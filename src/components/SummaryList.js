import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { summaryService } from '../services/api';

const SummaryList = ({ summaries, loading, onRefresh, onSummaryDeleted }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    setSearching(true);
    try {
      const results = await summaryService.searchSummaries(searchTerm);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this summary?')) {
      return;
    }

    setDeletingId(id);
    try {
      await summaryService.deleteSummary(id);
      onSummaryDeleted(id);
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Failed to delete summary');
    } finally {
      setDeletingId(null);
    }
  };

  const displaySummaries = searchResults.length > 0 ? searchResults : summaries;

  return (
    <div>
      <div className="card">
        <h2>All Summaries</h2>
        
        <div className="search-section">
          <div className="form-group">
            <label htmlFor="search">Search by Title</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Enter title to search..."
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button 
                className="btn" 
                onClick={handleSearch}
                disabled={searching}
              >
                {searching ? 'Searching...' : 'Search'}
              </button>
              {searchResults.length > 0 && (
                <button 
                  className="btn btn-secondary" 
                  onClick={() => {
                    setSearchTerm('');
                    setSearchResults([]);
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="actions">
          <button className="btn" onClick={onRefresh} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading summaries...</div>
      ) : displaySummaries.length === 0 ? (
        <div className="card">
          <p>No summaries found.</p>
          {searchResults.length > 0 && (
            <button 
              className="btn btn-secondary" 
              onClick={() => {
                setSearchTerm('');
                setSearchResults([]);
              }}
            >
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div>
          {searchResults.length > 0 && (
            <div className="search-info">
              <p>Found {searchResults.length} result(s) for "{searchTerm}"</p>
            </div>
          )}
          
          {displaySummaries.map(summary => (
            <div key={summary.id} className="summary-item">
              <div className="summary-header">
                <h3>{summary.title}</h3>
                <div className="summary-meta">
                  <span>Created: {new Date(summary.createdAt).toLocaleDateString()}</span>
                  <span>Updated: {new Date(summary.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
              
              <div className="summary-content">
                <p><strong>Custom Instruction:</strong> {summary.customInstruction || 'None'}</p>
                <p><strong>Original Transcript:</strong> {summary.originalTranscript.substring(0, 200)}...</p>
                <p><strong>Generated Summary:</strong> {summary.generatedSummary.substring(0, 200)}...</p>
              </div>
              
              <div className="summary-actions">
                <Link to={`/summary/${summary.id}`} className="btn">
                  View Details
                </Link>
                <button 
                  className="btn btn-danger" 
                  onClick={() => handleDelete(summary.id)}
                  disabled={deletingId === summary.id}
                >
                  {deletingId === summary.id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SummaryList; 