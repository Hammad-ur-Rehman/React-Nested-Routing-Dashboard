import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cardsData } from '../data/cardsData';

const CardDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const card = cardsData.find(card => card.id === parseInt(id));

  if (!card) {
    return (
      <div className="container">
        <div className="error">
          <h2>Card not found</h2>
          <p>The card you're looking for doesn't exist.</p>
          <button className="back-button" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Cards
      </button>
      
      <div className="detail-container">
        <img 
          src={card.image} 
          alt={card.title}
          className="detail-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/800x400/667eea/ffffff?text=No+Image';
          }}
        />
        
        <h1 className="detail-title">{card.title}</h1>
        
        <div className="detail-meta">
          <div className="meta-item">
            <div className="meta-label">Category</div>
            <div className="meta-value">{card.category}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Author</div>
            <div className="meta-value">{card.author}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Date</div>
            <div className="meta-value">{new Date(card.date).toLocaleDateString()}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Read Time</div>
            <div className="meta-value">{card.readTime}</div>
          </div>
        </div>
        
        <p className="detail-description">{card.content}</p>
      </div>
    </div>
  );
};

export default CardDetail;
