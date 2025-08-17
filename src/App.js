import React, { useEffect, useState } from 'react';
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import SummaryDetail from './components/SummaryDetail';
import SummaryForm from './components/SummaryForm';
import SummaryList from './components/SummaryList';
import { summaryService } from './services/api';

function App() {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSummaries();
  }, []);

  const loadSummaries = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await summaryService.getAllSummaries();
      setSummaries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSummaryCreated = (newSummary) => {
    setSummaries(prev => [newSummary, ...prev]);
  };

  const handleSummaryDeleted = (id) => {
    setSummaries(prev => prev.filter(summary => summary.id !== id));
  };

  const handleSummaryUpdated = (updatedSummary) => {
    setSummaries(prev => 
      prev.map(summary => 
        summary.id === updatedSummary.id ? updatedSummary : summary
      )
    );
  };

  return (
    <Router>
      <div className="App">
        <header className="header">
          <h1>AI Notes Summarizer</h1>
          <nav>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/create" className="nav-link">Create Summary</Link>
            <Link to="/summaries" className="nav-link">View All</Link>
          </nav>
        </header>

        <div className="container">
          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <Routes>
            <Route 
              path="/" 
              element={
                <div>
                  <h2>Welcome to AI Notes Summarizer</h2>
                  <p>Upload your meeting transcripts and get AI-powered summaries with custom instructions.</p>
                  <div className="quick-actions">
                    <Link to="/create" className="btn">Create New Summary</Link>
                    <Link to="/summaries" className="btn btn-secondary">View All Summaries</Link>
                  </div>
                  
                  {loading ? (
                    <div className="loading">Loading recent summaries...</div>
                  ) : (
                    <div>
                      <h3>Recent Summaries</h3>
                      {summaries.slice(0, 3).map(summary => (
                        <div key={summary.id} className="summary-item">
                          <h4>{summary.title}</h4>
                          <p><strong>Created:</strong> {new Date(summary.createdAt).toLocaleDateString()}</p>
                          <p><strong>Instruction:</strong> {summary.customInstruction}</p>
                          <Link to={`/summary/${summary.id}`} className="btn">View Details</Link>
                        </div>
                      ))}
                      {summaries.length === 0 && (
                        <p>No summaries yet. Create your first summary!</p>
                      )}
                    </div>
                  )}
                </div>
              } 
            />
            
            <Route 
              path="/create" 
              element={
                <SummaryForm 
                  onSummaryCreated={handleSummaryCreated}
                  onError={setError}
                />
              } 
            />
            
            <Route 
              path="/summaries" 
              element={
                <SummaryList 
                  summaries={summaries}
                  loading={loading}
                  onRefresh={loadSummaries}
                  onSummaryDeleted={handleSummaryDeleted}
                />
              } 
            />
            
            <Route 
              path="/summary/:id" 
              element={
                <SummaryDetail 
                  onSummaryUpdated={handleSummaryUpdated}
                  onSummaryDeleted={handleSummaryDeleted}
                  onError={setError}
                />
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App; 