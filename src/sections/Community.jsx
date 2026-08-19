import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { communityRecipes, whatYoureMaking } from '../data/products';
import './Community.css';

const Community = () => {
  return (
    <section className="community-section section-spacing">
      <div className="container">
        
        {/* What You're Making Top Section */}
        <div className="section-title">
          <h2>What You're Making</h2>
        </div>
        
        <div className="making-grid">
          {whatYoureMaking.map(item => (
            <div key={item.id} className="making-card">
              <div className="making-user">
                <img src={item.avatar} alt={item.user} className="avatar" />
                <span className="username">{item.user}</span>
                <img src={item.image} alt="recipe" className="making-thumb" />
              </div>
              <p className="making-quote">{item.quote}</p>
              <a href="#" className="making-link">{item.recipe}</a>
            </div>
          ))}
        </div>

        {/* Join the Community Bottom Section */}
        <div className="section-title community-title-margin">
          <h2>Join the Tasty Community!</h2>
        </div>
        <p className="submit-recipe-text">
          Have a recipe of your own to share? <a href="#" className="submit-link">Submit it here</a>
        </p>

        <div className="grid-6">
          {communityRecipes.map(recipe => (
            <RecipeCard key={recipe.id} {...recipe} badge="Community" />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Community;
