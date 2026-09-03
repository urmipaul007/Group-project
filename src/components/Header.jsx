import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, ChevronRight } from 'lucide-react';
import './Header.css';

const Header = ({ searchQuery, setSearchQuery }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  return (
    <>
      <header className="header">
        <div className="container header-content">
          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <a href="/" className="logo">
            TASTY
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul>
              <li><a href="#browse">Recipes <ChevronRight className="nav-arrow" size={14} /></a></li>
              <li><a href="#tips">Tips & Tricks <ChevronRight className="nav-arrow" size={14} /></a></li>
              <li><a href="#products">Products <ChevronRight className="nav-arrow" size={14} /></a></li>
              <li><a href="#newsletters">Newsletters <ChevronRight className="nav-arrow" size={14} /></a></li>
            </ul>
          </nav>

          {/* Search & Cart */}
          <div className="header-actions">
            <form className="search-bar" onSubmit={handleSearch}>
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search Tasty" 
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
            </form>
            <button className="cart-btn">
              <ShoppingBag size={24} />
            </button>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="sub-nav">
          <div className="container">
            <ul>
              <li><a href="#browse">Weeknight Dinners</a></li>
              <li><a href="#browse">Work Lunches</a></li>
              <li><a href="#browse">5 Ingredient Meals</a></li>
              <li><a href="#browse">Breakfasts to Delight</a></li>
              <li><a href="#browse">Latest Recipes</a></li>
              <li><a href="#browse">Family Dinners</a></li>
            </ul>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <span className="logo">TASTY</span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={28} />
            </button>
          </div>
          <nav className="mobile-menu-nav">
            <ul>
              <li><a href="#browse" onClick={() => setIsMobileMenuOpen(false)}>Recipes</a></li>
              <li><a href="#tips" onClick={() => setIsMobileMenuOpen(false)}>Tips & Tricks</a></li>
              <li><a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Products</a></li>
              <li><a href="#newsletters" onClick={() => setIsMobileMenuOpen(false)}>Newsletters</a></li>
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
