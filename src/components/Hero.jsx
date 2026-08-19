import React from 'react';
import { ChevronRight } from 'lucide-react';
import { articles } from '../data/articles';
import './Hero.css';

const Hero = () => {
  const weeknightDinners = [
    { id: 1, title: 'Creamy Lemon Chicken', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
    { id: 2, title: 'Hearty Zuppa Toscana', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
    { id: 3, title: 'Tteokbokki (Korean Rice Cakes)', image: 'https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=400&q=80' },
    { id: 4, title: 'French Onion Grilled Cheese', image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=400&q=80' }
  ];

  return (
    <section className="hero container">
      <div className="hero-grid">
        
        {/* Left Side: Featured Recipe */}
        <div className="hero-main">
          <div className="hero-main-header">
            <span className="category-label">What We're Cooking</span>
            <h1 className="hero-title">Coffee Granita</h1>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-blob"></div>
            <img 
              src="https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Coffee Granita" 
              className="hero-image"
            />
          </div>
        </div>

        {/* Right Side: What We're Reading */}
        <div className="hero-sidebar">
          <div className="sidebar-header">
            <h2>What We're Reading <ChevronRight size={18} className="arrow-icon" /></h2>
          </div>
          
          <div className="reading-list">
            <div className="reading-card featured-reading">
              <div className="reading-img-container">
                <img src={articles[0].image} alt={articles[0].title} />
              </div>
              <div className="reading-content">
                <h3 className="reading-title">{articles[0].title}</h3>
              </div>
            </div>
            
            <div className="sidebar-header mt-20">
              <h2>Weeknight Dinners <ChevronRight size={18} className="arrow-icon" /></h2>
            </div>
            <div className="weeknight-grid">
              {weeknightDinners.map(dinner => (
                <div key={dinner.id} className="weeknight-card">
                  <img src={dinner.image} alt={dinner.title} />
                  <p className="weeknight-title">{dinner.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
