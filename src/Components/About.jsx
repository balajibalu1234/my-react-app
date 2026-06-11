import React from "react";
import "./BakeryPage.css";

export default function About() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <h2>About Us</h2>
        <p className="section-label">Built on tradition, baked for today</p>
      </header>

      <main className="page-content about-page">
        <p>
          We combine classic New York baking with modern flavor twists, creating every
          loaf and pastry from scratch. Our team focuses on high-quality ingredients
          and time-honored techniques.
        </p>

        <div className="about-stats compact">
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
      </main>
    </div>
  );
}
