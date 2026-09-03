import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock3, Flame, Heart, SlidersHorizontal } from 'lucide-react';
import Header from './components/Header';
import RecipeCard from './components/RecipeCard';
import { allRecipes, popularRecipes, recipes } from './data/recipes';
import Footer from './components/Footer';
import './recipe-page.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All recipes');
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('Featured');

  const categories = ['All recipes', 'Dinner', 'Dessert', 'Community'];
  const filteredRecipes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const results = allRecipes.filter((recipe) => {
      const matchesCategory = activeCategory === 'All recipes' || recipe.category === activeCategory;
      const matchesSearch = !query || recipe.title.toLowerCase().includes(query);
      const matchesSaved = !savedOnly || favorites.includes(recipe.id);
      return matchesCategory && matchesSearch && matchesSaved;
    });
    return [...results].sort((first, second) => sortBy === 'A-Z' ? first.title.localeCompare(second.title) : 0);
  }, [activeCategory, favorites, savedOnly, searchQuery, sortBy]);

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id]);
  };

  return (
    <div className="app">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main>
        <section className="recipe-intro">
          <div className="container recipe-intro-inner">
            <div className="intro-copy">
              <p className="eyebrow"><Flame size={15} /> Cook something good</p>
              <h1>Recipes for<br /><em>every craving.</em></h1>
              <p className="intro-text">Big flavor, simple steps, and a little inspiration for whatever is on your mind tonight.</p>
              <a className="intro-link" href="#browse">Explore all recipes <ArrowRight size={17} /></a>
            </div>
            <div className="intro-art">
              <img src={recipes[1].image} alt="Colorful rice bowl with fresh vegetables" />
              <div className="art-note"><span>01</span><strong>Fresh<br />ideas</strong></div>
            </div>
          </div>
        </section>

        <section className="container featured-section">
          <div className="section-heading"><div><p className="eyebrow">The good stuff</p><h2>What's cooking</h2></div><span className="heading-rule" /></div>
          <div className="featured-grid">
            {popularRecipes.slice(0, 3).map((recipe, index) => <article className={`featured-card featured-card-${index + 1}`} key={recipe.id}><img src={recipe.image} alt={recipe.title} /><div className="featured-overlay"><span>Trending now</span><h3>{recipe.title}</h3><a href="#browse" aria-label={`See ${recipe.title}`}>See recipe <ArrowRight size={16} /></a></div></article>)}
          </div>
        </section>

        <section className="container browse-section" id="browse">
          <div className="browse-header">
            <div><p className="eyebrow">Find your next favorite</p><h2>Browse recipes</h2></div>
            <p className="result-count">{filteredRecipes.length} recipes</p>
          </div>
          <div className="browse-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Recipe categories">{categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)} type="button">{category}</button>)}</div>
            <button className={`filter-button ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters((current) => !current)} type="button"><SlidersHorizontal size={17} /> Filters</button>
          </div>
          {showFilters && <div className="filter-panel">
            <button className={`saved-toggle ${savedOnly ? 'active' : ''}`} onClick={() => setSavedOnly((current) => !current)} type="button"><span className="check-box">{savedOnly && <Check size={13} />}</span> Show saved recipes <span className="saved-total">{favorites.length}</span></button>
            <label className="sort-control">Sort by <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option>Featured</option><option>A-Z</option></select></label>
          </div>}
          {filteredRecipes.length ? <div className="recipe-browse-grid">{filteredRecipes.map((recipe, index) => <div className="browse-card-wrap" key={`${recipe.id}-${index}`}><button className={`favorite-button ${favorites.includes(recipe.id) ? 'saved' : ''}`} onClick={() => toggleFavorite(recipe.id)} aria-label={`${favorites.includes(recipe.id) ? 'Remove' : 'Save'} ${recipe.title}`} type="button"><Heart size={17} fill={favorites.includes(recipe.id) ? 'currentColor' : 'none'} /></button><RecipeCard {...recipe} /><div className="recipe-meta"><span><Clock3 size={13} /> 30 min</span><span>{recipe.category || 'Recipe'}</span></div></div>)}</div> : <div className="empty-recipes"><h3>No recipes found</h3><p>{savedOnly ? 'Save a recipe to find it here.' : 'Try another ingredient or category.'}</p></div>}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
