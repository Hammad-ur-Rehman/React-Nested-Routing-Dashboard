import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usersData } from '../data/usersData';

const Users = () => {
  const navigate = useNavigate();

  const handleUserClick = (userId) => {
    navigate(`/dashboard/users/${userId}`);
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'status-active' : 'status-inactive';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
        <h1>Users</h1>
        <p>Manage user accounts and profiles</p>
      </div>

      <div className="users-grid">
        {usersData.map(user => (
          <div 
            key={user.id} 
            className="user-card"
            onClick={() => handleUserClick(user.id)}
          >
            <div className="user-avatar-container">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="user-avatar"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100x100/667eea/ffffff?text=' + user.name.charAt(0);
                }}
              />
              <div className={`user-status ${getStatusColor(user.status)}`}>
                {user.status}
              </div>
            </div>
            
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-email">{user.email}</p>
              <p className="user-role">{user.role}</p>
              <p className="user-department">{user.department}</p>
              
              <div className="user-meta">
                <div className="user-location">📍 {user.location}</div>
                <div className="user-join-date">
                  Joined: {new Date(user.joinDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
