import React from 'react';
import './FeedbackTable.css';

const FeedbackTable = ({ feedbacks }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRatingStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (feedbacks.length === 0) {
    return (
      <div className="empty-state">
        <p>✨ No feedbacks yet. Be the first to share your thoughts! ✨</p>
      </div>
    );
  }

  return (
    <div className="feedback-table-container">
      <table className="feedback-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
            <th>Message</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((feedback) => (
            <tr key={feedback.id}>
              <td className="name-cell">{feedback.name}</td>
              <td className="email-cell">{feedback.email}</td>
              <td className="rating-cell">
                <span className="rating-stars">{getRatingStars(feedback.rating)}</span>
                <span className="rating-number">({feedback.rating}/5)</span>
              </td>
              <td className="message-cell">{feedback.message}</td>
              <td className="date-cell">{formatDate(feedback.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeedbackTable;

