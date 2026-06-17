import React, { useState, useMemo } from 'react';
import {
  Check,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronDown,
  Search,
  Filter,
  Eye,
  Mail,
  Phone,
  Calendar,
} from 'lucide-react';
import './ProjectApplicationsAdmin.css';

// Mock data - Replace with API call
const mockApplications = [
  {
    id: 'app_01',
    projectId: 'proj_01',
    projectTitle: 'Enterprise API Refactor',
    applicantId: 'user_01',
    applicantName: 'John Developer',
    applicantType: 'freelancer',
    email: 'john@example.com',
    phone: '+1-555-0101',
    coverLetter: 'I have 5 years of experience with Node.js and APIs. Your project aligns perfectly with my expertise.',
    proposedRate: 75,
    deliveryDays: 45,
    startDate: '2026-07-01',
    portfolio: 'https://johndeveloper.com',
    additionalInfo: 'Available to start immediately',
    appliedAt: '2026-06-10T10:30:00Z',
    status: 'pending',
    rating: 4.8,
    completedProjects: 24
  },
  {
    id: 'app_02',
    projectId: 'proj_01',
    projectTitle: 'Enterprise API Refactor',
    applicantId: 'user_02',
    applicantName: 'Tech Solutions Agency',
    applicantType: 'agency',
    email: 'hello@techsolutions.com',
    phone: '+1-555-0102',
    coverLetter: 'We specialize in enterprise API development. Our team of 8 developers is ready for this project.',
    proposedRate: 120,
    deliveryDays: 35,
    startDate: '2026-07-05',
    portfolio: 'https://techsolutions.com/portfolio',
    additionalInfo: 'Team includes DevOps and Security specialists',
    appliedAt: '2026-06-11T14:15:00Z',
    status: 'pending',
    rating: 4.9,
    completedProjects: 156
  },
  {
    id: 'app_03',
    projectId: 'proj_02',
    projectTitle: 'Mobile App UI Design System',
    applicantId: 'user_03',
    applicantName: 'Sarah Designer',
    applicantType: 'freelancer',
    email: 'sarah@example.com',
    phone: '+1-555-0103',
    coverLetter: 'Experienced in creating scalable design systems for mobile apps. Proficient with Figma and component design.',
    proposedRate: 65,
    deliveryDays: 28,
    startDate: '2026-07-03',
    portfolio: 'https://sarahdesigner.com',
    additionalInfo: 'Can provide weekly design reviews',
    appliedAt: '2026-06-09T09:20:00Z',
    status: 'approved',
    rating: 4.7,
    completedProjects: 32
  },
  {
    id: 'app_04',
    projectId: 'proj_03',
    projectTitle: 'E-Commerce Platform Development',
    applicantId: 'user_04',
    applicantName: 'Mike Backend Dev',
    applicantType: 'freelancer',
    email: 'mike@example.com',
    phone: '+1-555-0104',
    coverLetter: 'Rejected due to lack of payment integration experience.',
    proposedRate: 85,
    deliveryDays: 90,
    startDate: '2026-07-10',
    portfolio: 'https://mikedev.com',
    additionalInfo: 'Learning Stripe integration',
    appliedAt: '2026-06-08T16:45:00Z',
    status: 'rejected',
    rejectionReason: 'Insufficient payment gateway experience',
    rating: 4.2,
    completedProjects: 12
  },
  {
    id: 'app_05',
    projectId: 'proj_04',
    projectTitle: 'Content Management System',
    applicantId: 'user_05',
    applicantName: 'Development Studio Pro',
    applicantType: 'agency',
    email: 'contact@devstudiopro.com',
    phone: '+1-555-0105',
    coverLetter: 'We have successfully built 50+ CMS platforms. Our team is experienced with Node.js and Vue.js.',
    proposedRate: 100,
    deliveryDays: 40,
    startDate: '2026-07-08',
    portfolio: 'https://devstudiopro.com',
    additionalInfo: 'Full support included for 6 months',
    appliedAt: '2026-06-12T11:00:00Z',
    status: 'pending',
    rating: 4.95,
    completedProjects: 234
  }
];

const ProjectApplicationsAdmin = () => {
  const [applications, setApplications] = useState(mockApplications);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [expandedApp, setExpandedApp] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const fmtDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
      const matchesType = filterType === 'all' || app.applicantType === filterType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [applications, searchTerm, filterStatus, filterType]);

  const handleApprove = (appId) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, status: 'approved' } : app
      )
    );
  };

  const handleReject = (appId, reason = '') => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? { ...app, status: 'rejected', rejectionReason: reason }
          : app
      )
    );
  };

  const handleViewDetails = (app) => {
    setSelectedApp(app);
    setShowDetailModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'pending';
      case 'approved':
        return 'approved';
      case 'rejected':
        return 'rejected';
      default:
        return 'pending';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={14} />;
      case 'approved':
        return <CheckCircle2 size={14} />;
      case 'rejected':
        return <XCircle size={14} />;
      default:
        return <Clock size={14} />;
    }
  };

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    approved: applications.filter((a) => a.status === 'approved').length,
    rejected: applications.filter((a) => a.status === 'rejected').length
  };

  return (
    <div className="admin-applications-container">
      <div className="admin-header">
        <h1>Project Applications</h1>
        <p>Manage and review applications from freelancers and agencies</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Applications</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card pending">
          <div className="stat-label">Pending</div>
          <div className="stat-value">{stats.pending}</div>
        </div>
        <div className="stat-card approved">
          <div className="stat-label">Approved</div>
          <div className="stat-value">{stats.approved}</div>
        </div>
        <div className="stat-card rejected">
          <div className="stat-label">Rejected</div>
          <div className="stat-value">{stats.rejected}</div>
        </div>
      </div>

      <div className="controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by applicant name, email, or project..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters">
          <div className="filter-group">
            <Filter size={16} />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="filter-group">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="freelancer">Freelancer</option>
              <option value="agency">Agency</option>
            </select>
          </div>
        </div>
      </div>

      <div className="applications-list">
        {filteredApplications.length === 0 ? (
          <div className="empty-state">
            <p>No applications found</p>
          </div>
        ) : (
          filteredApplications.map((app) => (
            <div key={app.id} className={`application-item ${app.status}`}>
              <div className="app-main">
                <div className="app-header">
                  <div className="app-title">
                    <h3>{app.applicantName}</h3>
                    <span className={`type-badge ${app.applicantType}`}>
                      {app.applicantType}
                    </span>
                    <span className={`status-badge ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)}
                      {app.status}
                    </span>
                  </div>
                  <div className="app-rating">
                    <div className="rating-value">★ {app.rating}</div>
                    <div className="projects-count">{app.completedProjects} projects</div>
                  </div>
                </div>

                <div className="app-project">
                  <strong>Project:</strong> {app.projectTitle}
                </div>

                <div className="app-meta">
                  <div className="meta-item">
                    <Mail size={14} />
                    <span>{app.email}</span>
                  </div>
                  <div className="meta-item">
                    <Phone size={14} />
                    <span>{app.phone}</span>
                  </div>
                  <div className="meta-item">
                    <Calendar size={14} />
                    <span>Applied {fmtDate(app.appliedAt)}</span>
                  </div>
                </div>

                <div className="app-proposal">
                  <div className="proposal-item">
                    <span className="label">Proposed Rate:</span>
                    <span className="value">${app.proposedRate}/hr</span>
                  </div>
                  <div className="proposal-item">
                    <span className="label">Delivery:</span>
                    <span className="value">{app.deliveryDays} days</span>
                  </div>
                  <div className="proposal-item">
                    <span className="label">Start Date:</span>
                    <span className="value">{new Date(app.startDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="app-letter">
                  <p>{app.coverLetter}</p>
                </div>

                <div className="app-actions">
                  <button
                    className="detail-btn"
                    onClick={() => handleViewDetails(app)}
                  >
                    <Eye size={14} />
                    View Details
                  </button>

                  {app.status === 'pending' && (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() => handleApprove(app.id)}
                      >
                        <Check size={14} />
                        Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleReject(app.id)}
                      >
                        <X size={14} />
                        Reject
                      </button>
                    </>
                  )}

                  {app.status === 'rejected' && app.rejectionReason && (
                    <div className="rejection-reason">
                      <strong>Reason:</strong> {app.rejectionReason}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showDetailModal && selectedApp && (
        <ApplicationDetailModal
          application={selectedApp}
          onClose={() => setShowDetailModal(false)}
          onApprove={() => {
            handleApprove(selectedApp.id);
            setShowDetailModal(false);
          }}
          onReject={() => {
            handleReject(selectedApp.id);
            setShowDetailModal(false);
          }}
        />
      )}
    </div>
  );
};

const ApplicationDetailModal = ({ application, onClose, onApprove, onReject }) => {
  const fmtDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <>
      <div onClick={onClose} className="detail-modal-overlay" />
      <div className="detail-modal">
        <div className="detail-modal-header">
          <h2>Application Details</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="detail-modal-content">
          <div className="detail-section">
            <h3>Applicant Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="label">Name:</span>
                <span className="value">{application.applicantName}</span>
              </div>
              <div className="detail-item">
                <span className="label">Type:</span>
                <span className="value">
                  {application.applicantType.charAt(0).toUpperCase() + application.applicantType.slice(1)}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Email:</span>
                <span className="value">{application.email}</span>
              </div>
              <div className="detail-item">
                <span className="label">Phone:</span>
                <span className="value">{application.phone}</span>
              </div>
              <div className="detail-item">
                <span className="label">Rating:</span>
                <span className="value">★ {application.rating}</span>
              </div>
              <div className="detail-item">
                <span className="label">Completed Projects:</span>
                <span className="value">{application.completedProjects}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Project Proposal</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="label">Project:</span>
                <span className="value">{application.projectTitle}</span>
              </div>
              <div className="detail-item">
                <span className="label">Proposed Rate:</span>
                <span className="value">${application.proposedRate}/hour</span>
              </div>
              <div className="detail-item">
                <span className="label">Delivery Days:</span>
                <span className="value">{application.deliveryDays} days</span>
              </div>
              <div className="detail-item">
                <span className="label">Start Date:</span>
                <span className="value">{fmtDate(application.startDate)}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Cover Letter</h3>
            <p className="cover-letter">{application.coverLetter}</p>
          </div>

          {application.additionalInfo && (
            <div className="detail-section">
              <h3>Additional Information</h3>
              <p className="additional-info">{application.additionalInfo}</p>
            </div>
          )}

          {application.portfolio && (
            <div className="detail-section">
              <h3>Portfolio</h3>
              <a href={application.portfolio} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                {application.portfolio}
              </a>
            </div>
          )}
        </div>

        <div className="detail-modal-actions">
          <button className="cancel-btn" onClick={onClose}>
            Close
          </button>
          {application.status === 'pending' && (
            <>
              <button className="approve-btn" onClick={onApprove}>
                <Check size={14} />
                Approve
              </button>
              <button className="reject-btn" onClick={onReject}>
                <X size={14} />
                Reject
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default ProjectApplicationsAdmin;
