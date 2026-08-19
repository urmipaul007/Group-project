import React from 'react';
import './ArticleCard.css';

const ArticleCard = ({ title, image, category, large }) => {
  return (
    <div className={`article-card ${large ? 'article-card-large' : ''}`}>
      <div className="article-card-img-wrapper">
        <img src={image} alt={title} className="article-card-img" />
      </div>
      <div className="article-card-content">
        <h3 className="article-card-title">{title}</h3>
      </div>
    </div>
  );
};

export default ArticleCard;
