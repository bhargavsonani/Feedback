import React, { useState } from 'react';
import './FeedbackForm.css';

const FeedbackForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    rating: 5
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value
    }));
    setError('');
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setSubmitting(true);

    // Client-side validation
    if (!formData.name.trim()) {
      setError('Name is required');
      setSubmitting(false);
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      setSubmitting(false);
      return;
    }
    if (!formData.message.trim()) {
      setError('Message is required');
      setSubmitting(false);
      return;
    }

    const result = await onSubmit(formData);
    setSubmitting(false);

    if (result.success) {
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        message: '',
        rating: 5
      });
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(result.error || 'Failed to submit feedback');
    }
  };

  return (
    <div className="feedback-form">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your feedback message"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating *</label>
          <div className="rating-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <label key={star} className="star-label">
                <input
                  type="radio"
                  name="rating"
                  value={star}
                  checked={formData.rating === star}
                  onChange={handleChange}
                />
                <span className={`star ${formData.rating >= star ? 'filled' : ''}`}>
                  ⭐
                </span>
              </label>
            ))}
            <span className="rating-value">{formData.rating}/5</span>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">Feedback submitted successfully! 🎉</div>}

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;


