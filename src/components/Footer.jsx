import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        
        {/* Left Side: Newsletter & Socials */}
        <div className="footer-left">
          <h2 className="footer-logo">TASTY</h2>
          
          <div className="newsletter-section">
            <h3>Get the Tasty Newsletter</h3>
            <p className="email-req">Email address (required)</p>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit" className="btn-primary">Sign up</button>
            </form>
            <p className="recaptcha-text">
              This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
            </p>
          </div>

          <div className="social-section">
            <h3>Follow Tasty</h3>
            <div className="social-icons">
              <a href="#">FB</a>
              <a href="#">TW</a>
              <a href="#">IG</a>
              <a href="#">YT</a>
            </div>
          </div>

          <p className="copyright">© 2024 BuzzFeed, Inc</p>
        </div>

        {/* Right Side: Links & Badges */}
        <div className="footer-right">
          <div className="app-badges">
            <a href="#" className="app-badge"><img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" /></a>
            <a href="#" className="app-badge"><img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" /></a>
          </div>
          
          <nav className="footer-links">
            <ul>
              <li><a href="#">Send feedback</a></li>
              <li><a href="#">Recipes by Ingredient</a></li>
              <li><a href="#">Community Recipes</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">User Agreement</a></li>
              <li><a href="#">Accessibility Statement</a></li>
              <li><a href="#">Our Tasty Values</a></li>
              <li><a href="#">Advertise with Tasty</a></li>
            </ul>
          </nav>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
