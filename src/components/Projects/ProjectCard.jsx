import React from 'react';
import { Briefcase, DollarSign, Clock, Zap, Users, ArrowRight } from 'lucide-react';
import './ProjectCard.css';

const ProjectCard = ({ project, isApplied, onApply, viewMode }) => {
  const fmtDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const daysLeft = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
    return daysLeft;
  };

  const daysLeft = getDaysUntilDeadline(project.deadline);
  const isUrgent = daysLeft <= 7;

  return (
    <div className={`project-card ${viewMode} ${isApplied ? 'applied' : ''}`}>
      <div className="project-card-header">
        <div className="header-top">
          <span className="category-badge">{project.category}</span>
          {isUrgent && <span className="urgent-badge">Urgent</span>}
          {isApplied && <span className="applied-badge">Applied</span>}
        </div>
        <h3 className="project-title">{project.title}</h3>
      </div>

      <p className="project-description">{project.description}</p>

      <div className="project-meta">
        <div className="meta-item">
          <DollarSign size={14} />
          <span>${project.budget.toLocaleString()}</span>
        </div>
        <div className="meta-item">
          <Clock size={14} />
          <span>{project.duration}</span>
        </div>
        <div className="meta-item">
          <Zap size={14} />
          <span>{project.level}</span>
        </div>
        <div className="meta-item">
          <Users size={14} />
          <span>{project.applicants} applicants</span>
        </div>
      </div>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="project-footer">
        <div className="deadline-info">
          <Briefcase size={14} />
          <span className={isUrgent ? 'urgent' : ''}>
            {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
          </span>
        </div>
        <button
          className={`apply-btn ${isApplied ? 'applied' : ''}`}
          onClick={() => !isApplied && onApply(project)}
          disabled={isApplied}
        >
          {isApplied ? 'Applied' : 'Apply Now'}
          {!isApplied && <ArrowRight size={14} />}
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
