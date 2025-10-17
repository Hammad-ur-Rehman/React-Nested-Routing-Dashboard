import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Products from './Products';
import Users from './Users';
import GitHubFinder from './GitHubFinder';
import ProductDetail from './ProductDetail';
import UserDetail from './UserDetail';

const Dashboard = () => {
  const location = useLocation();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your application data and tools</p>
      </div>

      <div className="dashboard-content">
        {location.pathname === '/dashboard' && (
          <div className="dashboard-main">
            <h2>Welcome to the Dashboard</h2>
            <p>Choose a section to explore:</p>
            
            <div className="dashboard-buttons">
              <Link to="/dashboard/products" className="dashboard-button">
                <div className="button-icon">📦</div>
                <h3>Products</h3>
                <p>Manage product inventory and details</p>
              </Link>
              
              <Link to="/dashboard/users" className="dashboard-button">
                <div className="button-icon">👥</div>
                <h3>Users</h3>
                <p>View and manage user accounts</p>
              </Link>
              
              <Link to="/dashboard/github" className="dashboard-button">
                <div className="button-icon">🔍</div>
                <h3>GitHub Finder</h3>
                <p>Search and explore GitHub users</p>
              </Link>
            </div>
          </div>
        )}

        <Routes>
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="users" element={<Users />} />
          <Route path="users/:id" element={<UserDetail />} />
          <Route path="github" element={<GitHubFinder />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
