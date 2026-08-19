import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LatestRecipes from './sections/LatestRecipes';
import PopularRecipes from './sections/PopularRecipes';
import LatestGuides from './sections/LatestGuides';
import Community from './sections/Community';
import Shows from './sections/Shows';
import Collections from './sections/Collections';
import MoreGuides from './sections/MoreGuides';
import Shop from './sections/Shop';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="app">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main>
        {searchQuery ? (
          <div className="container section-spacing">
            <h2 className="section-title">Search Results for "{searchQuery}"</h2>
            <LatestRecipes filter={searchQuery} />
          </div>
        ) : (
          <>
            <Hero />

            <LatestRecipes />
            <PopularRecipes />
            <LatestGuides />
            <Community />
            <Shows />
            <Collections />
            <MoreGuides />
            <Shop />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
