import React from 'react';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
  return (
    <section className="shop-section section-spacing">
      <div className="container">
        <div className="shop-layout">
          
          {/* Cookbooks Column */}
          <div className="shop-column">
            <div className="shop-header">
              <h2>Shop Tasty Cookbooks</h2>
              <a href="#" className="shop-all">Shop all</a>
            </div>
            <div className="cookbooks-grid">
              {products.cookbooks.map(book => (
                <div key={book.id} className="shop-item">
                  <div className="shop-img-wrapper">
                    <img src={book.image} alt={book.title} />
                  </div>
                  <p className="shop-item-title">{book.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cookware Column */}
          <div className="shop-column">
            <div className="shop-header">
              <h2>Shop Tasty Cookware</h2>
              <a href="#" className="shop-all">Shop all</a>
            </div>
            <div className="cookware-item">
              <div className="cookware-img-wrapper">
                <img src={products.cookware.image} alt={products.cookware.title} />
              </div>
              <p className="shop-item-title">{products.cookware.title}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Shop;
