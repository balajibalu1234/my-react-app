import React from "react";
import "./BakeryPage.css";

export default function Menu() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <h2>Menu</h2>
        <p className="section-label">Handmade pastries & breads</p>
      </header>

      <main className="page-content">
        <div className="menu-grid">
          <article className="menu-item">
            <h3>Flaky Croissant</h3>
            <p>Buttery layers baked fresh every day.</p>
            <strong>$3.50</strong>
          </article>

          <article className="menu-item">
            <h3>Classic Sourdough</h3>
            <p>Deeply caramelized crust and airy crumb.</p>
            <strong>$7.00</strong>
          </article>

          <article className="menu-item">
            <h3>Chocolate Babka</h3>
            <p>Rich, swirled chocolate treat.</p>
            <strong>$6.25</strong>
          </article>
        </div>
      </main>
    </div>
  );
}
