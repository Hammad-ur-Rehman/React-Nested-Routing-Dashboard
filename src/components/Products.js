import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productsData } from '../data/productsData';

const Products = () => {
  const navigate = useNavigate();

  const handleProductClick = (productId) => {
    navigate(`/dashboard/products/${productId}`);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
        <h1>Products</h1>
        <p>Manage your product inventory</p>
      </div>

      <div className="products-grid">
        {productsData.map(product => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => handleProductClick(product.id)}
          >
            <div className="product-image-container">
              <img 
                src={product.image} 
                alt={product.name}
                className="product-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200/667eea/ffffff?text=No+Image';
                }}
              />
              <div className="product-badge">{product.category}</div>
            </div>
            
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-brand">{product.brand}</p>
              <p className="product-description">{product.description}</p>
              
              <div className="product-meta">
                <div className="product-price">${product.price}</div>
                <div className="product-rating">
                  ⭐ {product.rating}
                </div>
              </div>
              
              <div className="product-stock">
                Stock: {product.stock} units
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
