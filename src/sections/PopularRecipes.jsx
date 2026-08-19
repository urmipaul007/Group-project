import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { popularRecipes } from '../data/recipes';

const PopularRecipes = () => {
  return (
    <section className="container section-spacing">
      <div className="section-title">
        <h2>Popular Recipes This Week</h2>
      </div>
      <div className="grid-6">
        {popularRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} {...recipe} />
        ))}
      </div>
    </section>
  );
};

export default PopularRecipes;
