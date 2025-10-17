import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import { cardsData } from '../data/cardsData';

const CardsList = () => {
  return (
    <div className="container">
      <div className="header">
        <h1>Technology Articles</h1>
        <p>Click on any card to read the full article</p>
        <div style={{ marginTop: '20px' }}>
          <Link to="/dashboard" className="dashboard-link">
            🏠 Go to Dashboard
          </Link>
        </div>
      </div>
      
      <div className="cards-grid">
        {cardsData.map(card => (
          <Card key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
};

export default CardsList;
