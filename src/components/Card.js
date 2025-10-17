import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ card }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/card/${card.id}`);
  };

  return (
    <div className="card" onClick={handleCardClick}>
      <img 
        src={card.image} 
        alt={card.title}
        className="card-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x200/667eea/ffffff?text=No+Image';
        }}
      />
      <h3 className="card-title">{card.title}</h3>
      <p className="card-description">{card.description}</p>
      <div className="card-meta">
        <span className="card-category">{card.category}</span>
        <span>{card.readTime}</span>
      </div>
    </div>
  );
};

export default Card;
