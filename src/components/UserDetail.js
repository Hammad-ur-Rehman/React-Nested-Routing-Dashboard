import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usersData } from '../data/usersData';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const user = usersData.find(user => user.id === parseInt(id));

  if (!user) {
    return (
      <div className="page-container">
        <div className="error-message">
          <h2>User not found</h2>
          <p>The user you're looking for doesn't exist.</p>
          <button className="btn-primary" onClick={() => navigate('/dashboard/users')}>
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    return status === 'Active' ? 'status-active' : 'status-inactive';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <button className="back-link" onClick={() => navigate('/dashboard/users')}>
          ← Back to Users
        </button>
        <h1>User Profile</h1>
      </div>
      
      <div className="user-detail-container">
        <div className="user-detail-header">
          <div className="user-detail-avatar">
            <img 
              src={user.avatar} 
              alt={user.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150x150/667eea/ffffff?text=' + user.name.charAt(0);
              }}
            />
            <div className={`user-detail-status ${getStatusColor(user.status)}`}>
              {user.status}
            </div>
          </div>
          
          <div className="user-detail-info">
            <h2>{user.name}</h2>
            <p className="user-detail-email">{user.email}</p>
            <p className="user-detail-role">{user.role} • {user.department}</p>
            <p className="user-detail-location">📍 {user.location}</p>
          </div>
        </div>
        
        <div className="user-detail-content">
          <div className="user-detail-section">
            <h3>Contact Information</h3>
            <div className="contact-info">
              <div className="contact-item">
                <strong>Email:</strong> {user.email}
              </div>
              <div className="contact-item">
                <strong>Phone:</strong> {user.phone}
              </div>
              <div className="contact-item">
                <strong>Location:</strong> {user.location}
              </div>
            </div>
          </div>
          
          <div className="user-detail-section">
            <h3>Account Information</h3>
            <div className="account-info">
              <div className="account-item">
                <strong>Role:</strong> {user.role}
              </div>
              <div className="account-item">
                <strong>Department:</strong> {user.department}
              </div>
              <div className="account-item">
                <strong>Join Date:</strong> {new Date(user.joinDate).toLocaleDateString()}
              </div>
              <div className="account-item">
                <strong>Last Login:</strong> {new Date(user.lastLogin).toLocaleDateString()}
              </div>
            </div>
          </div>
          
          <div className="user-detail-section">
            <h3>Bio</h3>
            <p className="user-bio">{user.bio}</p>
          </div>
        </div>
        
        <div className="user-actions">
          <button className="btn-primary">Send Message</button>
          <button className="btn-secondary">Edit Profile</button>
          <button className="btn-danger">Deactivate User</button>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
