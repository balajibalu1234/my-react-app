import React from "react";
import "./BakeryPage.css";

export default function Contact() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <h2>Contact</h2>
        <p className="section-label">Get in touch</p>
      </header>

      <main className="page-content contact-page">
        <p>Reach us at:</p>
        <p>
          <a href="mailto:hello@breadsnyc.com">hello@breadsnyc.com</a>
        </p>
        <p>
          <a href="tel:+12125551234">(212) 555-1234</a>
        </p>
      </main>
    </div>
  );
}
