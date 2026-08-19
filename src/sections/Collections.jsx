import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { collectionRecipes } from '../data/recipes';

const Collections = () => {
  return (
    <section className="container section-spacing">
      <div className="collections-grid grid-2">
        {Object.entries(collectionRecipes).map(([categoryName, recipes]) => (
          <div key={categoryName} className="collection-section" style={{ marginBottom: '40px' }}>
            <h2 className="section-title" style={{ fontSize: '1.25rem' }}>{categoryName}</h2>
            <div className="grid-4" style={{ gap: '10px' }}>
              {recipes.map(recipe => (
                <RecipeCard key={recipe.id} {...recipe} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Collections;
