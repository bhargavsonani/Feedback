import React, { useState, useEffect } from 'react';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import AnalyticsCards from './components/AnalyticsCards';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({
    totalFeedbacks: 0,
    averageRating: 0,
    positiveCount: 0,
    negativeCount: 0
  });
  const [loading, setLoading] = useState(false);

  // Fetch all feedbacks
  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/feedback`);
      if (response.ok) {
        const data = await response.json();
        setFeedbacks(data);
      }
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stats`);
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
    fetchStats();
  }, []);

  const handleFeedbackSubmit = async (feedbackData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(feedbackData),
      });

      if (response.ok) {
        // Refresh feedbacks and stats
        await fetchFeedbacks();
        await fetchStats();
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.error || 'Failed to submit feedback' };
      }
    } catch (error) {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>💬 Feedback Hub</h1>
          <p>Share your thoughts • Track insights • Make an impact</p>
        </header>

        <AnalyticsCards stats={stats} />

        <div className="main-content">
          <div className="form-section">
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
          </div>

          <div className="table-section">
            <h2>All Feedbacks</h2>
            {loading ? (
              <div className="loading">Loading feedbacks...</div>
            ) : (
              <FeedbackTable feedbacks={feedbacks} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

