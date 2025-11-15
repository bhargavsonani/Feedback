import React, { useEffect, useState } from 'react';
import './AnalyticsCards.css';

const AnalyticsCards = ({ stats }) => {
  return (
    <div className="analytics-cards">
      <div className="card">
        <div className="card-icon">📊</div>
        <div className="card-content">
          <h3>Total Feedbacks</h3>
          <p className="card-value">{stats.totalFeedbacks}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-icon">⭐</div>
        <div className="card-content">
          <h3>Average Rating</h3>
          <p className="card-value">{stats.averageRating.toFixed(2)}</p>
        </div>
      </div>

      <div className="card positive">
        <div className="card-icon">👍</div>
        <div className="card-content">
          <h3>Positive (4+)</h3>
          <p className="card-value">{stats.positiveCount}</p>
        </div>
      </div>

      <div className="card negative">
        <div className="card-icon">👎</div>
        <div className="card-content">
          <h3>Negative (&lt;3)</h3>
          <p className="card-value">{stats.negativeCount}</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCards;


