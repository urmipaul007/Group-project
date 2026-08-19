import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ title, image, category, badge }) => {
  return (
    <div className="recipe-card">
      <div className="recipe-card-img-wrapper">
        <img src={image} alt={title} className="recipe-card-img" />
        {badge && <span className="recipe-card-badge">{badge}</span>}
      </div>
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{title}</h3>
      </div>
    </div>
  );
};

export default RecipeCard;
