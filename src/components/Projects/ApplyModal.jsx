import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import './ApplyModal.css';

const ApplyModal = ({ project, onClose, onSubmit }) => {
  const user = useAuthStore((state) => state.user);
  const profile = useAuthStore((state) => state.profile);
  
  const [formData, setFormData] = useState({
    coverLetter: '',
    proposedRate: '',
    startDate: '',
    deliveryDays: '',
    portfolio: '',
    additionalInfo: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = 'Cover letter is required';
    } else if (formData.coverLetter.length < 20) {
      newErrors.coverLetter = 'Cover letter must be at least 20 characters';
    }

    if (!formData.proposedRate) {
      newErrors.proposedRate = 'Proposed rate is required';
    } else if (isNaN(formData.proposedRate) || formData.proposedRate <= 0) {
      newErrors.proposedRate = 'Please enter a valid rate';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.deliveryDays) {
      newErrors.deliveryDays = 'Delivery days is required';
    } else if (isNaN(formData.deliveryDays) || formData.deliveryDays <= 0) {
      newErrors.deliveryDays = 'Please enter a valid number of days';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      onSubmit({
        projectId: project.id,
        applicantId: user?.id,
        applicantType: user?.role,
        applicantName: user?.name || profile?.name || 'Unknown',
        email: user?.email || profile?.email,
        ...formData,
        appliedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const minDeliveryDate = new Date();
  minDeliveryDate.setDate(minDeliveryDate.getDate() + 1);
  const minDate = minDeliveryDate.toISOString().split('T')[0];

  return (
    <>
      <div onClick={onClose} className="apply-modal-overlay" />
      <div className="apply-modal">
        <div className="apply-modal-header">
          <div>
            <h2>Apply to Project</h2>
            <p>{project.title}</p>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form className="apply-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Project Details</h3>
            <div className="project-summary">
              <div className="summary-item">
                <span className="label">Budget</span>
                <span className="value">${project.budget.toLocaleString()}</span>
              </div>
              <div className="summary-item">
                <span className="label">Category</span>
                <span className="value">{project.category}</span>
              </div>
              <div className="summary-item">
                <span className="label">Duration</span>
                <span className="value">{project.duration}</span>
              </div>
              <div className="summary-item">
                <span className="label">Level</span>
                <span className="value">{project.level}</span>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Your Application</h3>

            <div className="form-group">
              <label>Cover Letter *</label>
              <textarea
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                placeholder="Introduce yourself and explain why you're a great fit for this project..."
                rows={5}
                className={errors.coverLetter ? 'error' : ''}
              />
              {errors.coverLetter && (
                <span className="error-message">{errors.coverLetter}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Proposed Rate (per hour/day) *</label>
                <div className="input-with-icon">
                  <span className="currency">$</span>
                  <input
                    type="number"
                    name="proposedRate"
                    value={formData.proposedRate}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    className={errors.proposedRate ? 'error' : ''}
                  />
                </div>
                {errors.proposedRate && (
                  <span className="error-message">{errors.proposedRate}</span>
                )}
              </div>

              <div className="form-group">
                <label>Estimated Delivery (days) *</label>
                <input
                  type="number"
                  name="deliveryDays"
                  value={formData.deliveryDays}
                  onChange={handleChange}
                  placeholder="e.g., 14"
                  min="1"
                  className={errors.deliveryDays ? 'error' : ''}
                />
                {errors.deliveryDays && (
                  <span className="error-message">{errors.deliveryDays}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                min={today}
                className={errors.startDate ? 'error' : ''}
              />
              {errors.startDate && (
                <span className="error-message">{errors.startDate}</span>
              )}
            </div>

            <div className="form-group">
              <label>Portfolio Link (Optional)</label>
              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://yourportfolio.com"
              />
            </div>

            <div className="form-group">
              <label>Additional Information (Optional)</label>
              <textarea
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                placeholder="Any additional details about your experience or approach..."
                rows={3}
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Submit Application
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ApplyModal;
