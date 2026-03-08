import React, { useEffect } from 'react';
import './About.css';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="about-page">
      <div className="about-container">
        <section className="about-hero">
          <h1>About TrendyBuyz</h1>
          <p className="subtitle">Elevate Your Style. Online.</p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At TrendyBuyz, we believe that everyone deserves access to premium fashion and lifestyle products without breaking the bank. Our mission is to make high-quality shopping simple, transparent, and rewarding by aggregating the best products from top retailers in one place.
          </p>
        </section>

        <section className="about-section">
          <h2>Why Choose TrendyBuyz?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Curated Selection</h3>
              <p>Hand-picked products from Amazon, Flipkart, Myntra, and more. Every item is verified for quality and authenticity.</p>
            </div>
            <div className="benefit-card">
              <h3>Price Comparison</h3>
              <p>Compare prices across multiple retailers instantly. We help you find the best deals without visiting multiple websites.</p>
            </div>
            <div className="benefit-card">
              <h3>Trusted Retailers</h3>
              <p>Shop exclusively from verified, trusted retailers. Your security and satisfaction are our top priorities.</p>
            </div>
            <div className="benefit-card">
              <h3>Expert Curation</h3>
              <p>Our editorial team carefully selects trending items and timeless classics to keep your wardrobe fresh.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <ul className="values-list">
            <li><strong>Transparency:</strong> We're upfront about pricing, discounts, and retailer information</li>
            <li><strong>Quality:</strong> Every product meets our rigorous quality standards</li>
            <li><strong>Trust:</strong> We partner only with verified, reputable retailers</li>
            <li><strong>Affordability:</strong> We help you find the best prices on premium items</li>
            <li><strong>Innovation:</strong> We continuously improve to enhance your shopping experience</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Meet Our Community</h2>
          <p>
            Thousands of fashion enthusiasts trust TrendyBuyz to find their next favorite piece. Join our growing community of style-savvy shoppers who appreciate quality, value, and convenience.
          </p>
        </section>
      </div>
    </main>
  );
}
