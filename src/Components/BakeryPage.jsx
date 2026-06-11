import { useState } from "react";
import "./BakeryPage.css";
import { Link } from "react-router-dom";

function BakeryPage() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isElementsDropdownOpen, setIsElementsDropdownOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid");

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);
  const toggleElementsDropdown = () => setIsElementsDropdownOpen(!isElementsDropdownOpen);
  const closeElementsDropdown = () => setIsElementsDropdownOpen(false);

  const scrollToElement = (id) => {
    closeElementsDropdown();
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="bakery-page">
      <div className="logo-bar" role="navigation" aria-label="partners">
        <div className="logo-item" title="Local Supplier" aria-hidden="true">
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
            <circle cx="24" cy="24" r="22" fill="#F2C94C" />
            <path d="M14 30c4-5 10-5 14 0" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
        <div className="logo-item" title="Baker's Co" aria-hidden="true">
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
            <rect x="4" y="8" width="40" height="32" rx="8" fill="#8B5D41" />
            <circle cx="24" cy="22" r="6" fill="#FDF8F1" />
          </svg>
        </div>
        <div className="logo-item" title="Artisan Partners" aria-hidden="true">
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
            <path d="M6 34c6-10 30-10 36 0" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
            <rect x="6" y="6" width="36" height="20" rx="6" fill="#E07A5F" />
          </svg>
        </div>
      </div>

      <header className="sticky-header">
        <div className="header-container">
          <div className="header-logo"><Link to="/">Breads Bakery NYC</Link></div>
          <div className="header-controls">
            <div className="nav-menu">
              <button className="dropdown-toggle" onClick={toggleDropdown}>
                ☰ Navigation
              </button>

              <div className={`dropdown-menu ${isDropdownOpen ? "open" : ""}`}>
                <Link to="/menu" onClick={closeDropdown}>Menu</Link>
                <Link to="/about" onClick={closeDropdown}>About</Link>
                <Link to="/contact" onClick={closeDropdown}>Contact</Link>
              </div>
            </div>

            <div className="elements-dropdown">
              <button className="elements-toggle" onClick={toggleElementsDropdown}>
                Pages ▼
              </button>

              <div className={`elements-menu ${isElementsDropdownOpen ? "open" : ""}`}>
                <Link to="/menu" onClick={() => { closeElementsDropdown(); }}>Featured Menu</Link>
                <Link to="/about" onClick={() => { closeElementsDropdown(); }}>About Us</Link>
                <Link to="/contact" onClick={() => { closeElementsDropdown(); }}>Contact</Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="bakery-page-content">
        <header className="bakery-hero">
          <div className="bakery-hero-body">
            <div className="bakery-hero-content">
              <p className="bakery-overline">Freshly baked every morning in New York</p>
              <h1>Warm bread. Sweet pastries. Big flavor.</h1>
              <p className="bakery-hero-text">
                Explore our signature loaves, handcrafted challah, flaky croissants,
                and classic NYC bakery favorites made with high-quality ingredients.
              </p>
              <div className="bakery-hero-actions">
                <Link className="primary-btn" to="/menu">Order Online</Link>
                <Link className="secondary-btn" to="/menu">View Menu</Link>
              </div>
            </div>
          </div>

          <div className="bakery-hero-visual">
            <img
              src="https://plus.unsplash.com/premium_photo-1665669263531-cdcbe18e7fe4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFrZXJ5fGVufDB8fDB8fHww"
              alt="Assorted fresh bakery goods"
            />
          </div>
        </header>

        <main>
          <section className="bakery-featured" id="menu">
            <div className="section-header">
              <p>Featured specialties</p>
              <h2>Our best sellers</h2>
            </div>

            <div className={`bakery-cards view-${viewMode}`}>
              <article className="bakery-card">
                <img
                  className="card-image"
                  src="https://images.unsplash.com/photo-1564518098559-2d370ceb70f1?auto=format&fit=crop&w=800&q=80"
                  alt="Flaky croissant"
                />
                <div className="card-copy">
                  <h3>Flaky Croissant</h3>
                  <p>Buttery layers baked fresh every day with a crisp, golden crust.</p>
                </div>
              </article>

              <article className="bakery-card">
                <img
                  className="card-image"
                  src="https://images.unsplash.com/photo-1600280016608-4f59d2e51214?auto=format&fit=crop&w=800&q=80"
                  alt="Classic sourdough loaf"
                />
                <div className="card-copy">
                  <h3>Classic Sourdough</h3>
                  <p>Deeply caramelized crust with a tangy, airy crumb inside.</p>
                </div>
              </article>

              <article className="bakery-card">
                <img
                  className="card-image"
                  src="https://images.unsplash.com/photo-1512058564366-c9e6d242f8b8?auto=format&fit=crop&w=800&q=80"
                  alt="Chocolate babka"
                />
                <div className="card-copy">
                  <h3>Chocolate Babka</h3>
                  <p>Rich, swirled chocolate and tender dough for a sweet treat.</p>
                </div>
              </article>
            </div>
          </section>

          <section className="bakery-about" id="about">
            <div className="about-media">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                alt="Baker arranging breads"
              />
            </div>

            <div className="about-text">
              <p className="section-label">Neighborhood bakery</p>
              <h2>Built on tradition, baked for today</h2>
              <p>
                We combine classic New York baking with modern flavor twists, creating
                every loaf and pastry from scratch. Whether you crave sourdough,
                brioche, or sweet cinnamon rolls, we've got something to brighten your day.
              </p>

              <div className="about-stats">
                <div>
                  <strong>20+</strong>
                  <span>Years baking</span>
                </div>
                <div>
                  <strong>35+</strong>
                  <span>Daily menu items</span>
                </div>
                <div>
                  <strong>4.9/5</strong>
                  <span>Customer reviews</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bakery-footer" id="contact">
          <div className="footer-content">
            <div>
              <h3>Breads Bakery NYC</h3>
              <p>123 Broadway, Manhattan, NY</p>
              <p>Mon - Sat: 7am - 7pm</p>
            </div>
            <div className="footer-actions">
              <a href="mailto:hello@breadsnyc.com">hello@breadsnyc.com</a>
              <a href="tel:+12125551234">(212) 555-1234</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default BakeryPage;
