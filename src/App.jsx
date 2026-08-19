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
            <div className="container" style={{ textAlign: 'center', margin: '40px auto' }}>
              <p style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase', marginBottom: '8px' }}>Advertisement</p>
              <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=150&q=80" alt="Advertisement" style={{ maxWidth: '100%', height: 'auto', margin: '0 auto', display: 'block' }} />
            </div>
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
