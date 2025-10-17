import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsData } from '../data/productsData';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const product = productsData.find(product => product.id === parseInt(id));

  if (!product) {
    return (
      <div className="page-container">
        <div className="error-message">
          <h2>Product not found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <button className="btn-primary" onClick={() => navigate('/dashboard/products')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <button className="back-link" onClick={() => navigate('/dashboard/products')}>
          ← Back to Products
        </button>
        <h1>{product.name}</h1>
      </div>
      
      <div className="product-detail-container">
        <div className="product-detail-image">
          <img 
            src={product.image} 
            alt={product.name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x400/667eea/ffffff?text=No+Image';
            }}
          />
        </div>
        
        <div className="product-detail-info">
          <div className="product-detail-header">
            <h2>{product.name}</h2>
            <div className="product-category">{product.category}</div>
          </div>
          
          <div className="product-detail-price">
            <span className="price">${product.price}</span>
            <span className="rating">⭐ {product.rating}</span>
          </div>
          
          <p className="product-detail-description">{product.description}</p>
          
          <div className="product-detail-meta">
            <div className="meta-item">
              <strong>Brand:</strong> {product.brand}
            </div>
            <div className="meta-item">
              <strong>Stock:</strong> {product.stock} units available
            </div>
            <div className="meta-item">
              <strong>Category:</strong> {product.category}
            </div>
          </div>
          
          <div className="product-specifications">
            <h3>Specifications</h3>
            <div className="specs-grid">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="spec-item">
                  <span className="spec-label">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                  <span className="spec-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="product-actions">
            <button className="btn-primary">Add to Cart</button>
            <button className="btn-secondary">Add to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
