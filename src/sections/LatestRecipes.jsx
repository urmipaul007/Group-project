import React from 'react';
import { ChevronRight } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { recipes, allRecipes } from '../data/recipes';

const LatestRecipes = ({ filter = '' }) => {
  let displayedRecipes = filter 
    ? allRecipes.filter(r => r.title.toLowerCase().includes(filter.toLowerCase()))
    : recipes;
  
  if (filter && displayedRecipes.length === 0) {
    return (
      <div className="empty-state">
        <p>No recipes found.</p>
        <p>Try searching for pasta, chicken, dessert...</p>
      </div>
    );
  }

  return (
    <section className="container section-spacing">
      {!filter && (
        <div className="section-title">
          <h2>Latest Recipes</h2>
          <ChevronRight size={20} />
        </div>
      )}
      <div className="grid-6">
        {displayedRecipes.map((recipe, index) => (
          <div key={`${recipe.id}-${index}`} className="animate-fade" style={{animationDelay: `${index * 0.05}s`}}>
            <RecipeCard {...recipe} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestRecipes;
