import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';
import Card from '../components/Card';
import Testimonials from '../components/Testimonials';
import './Home.css';

export default function Home() {
  const trendyProducts = useFetchProducts('category', 'trendy');
  const hotDeals = useFetchProducts('category', 'hot-deals');
  const offers = useFetchProducts('category', 'offers');
  const menProducts = useFetchProducts('gender', 'men');
  const womenProducts = useFetchProducts('gender', 'women');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="home">
      <section className="hero container">
        <div className="lookbook">
          <img src="/Heroimage.jpg" alt="Premium fashion lookbook" />
          <div className="overlay-text">
            <h1>Curated Fashion & Lifestyle</h1>
            <p>Discover premium products from top retailers, all in one place</p>
            <Link to="/collections/trendy" className="cta-button" style={{ marginTop: '1.5rem', display: 'inline-block' }}>Shop Now</Link>
          </div>
        </div>
      </section>

      <section className="features container">
        <div className="feature-item">
          <div className="feature-icon">📱</div>
          <h3>One-Click Shopping</h3>
          <p>Compare prices across Amazon, Flipkart, and Myntra instantly</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">✓</div>
          <h3>Verified Products</h3>
          <p>Only hand-curated, premium items you can trust</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">🎯</div>
          <h3>Best Deals</h3>
          <p>Get the lowest prices with our exclusive partnerships</p>
        </div>
      </section>

      <section className="collection container">
        <h2>🔥 Trending Now</h2>
        <div className="grid">
          {trendyProducts.map(p => <Card key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="collection container">
        <h2>⚡ Hot Deals</h2>
        <div className="grid">
          {hotDeals.map(p => <Card key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="collection container">
        <h2>🎁 Limited Offers</h2>
        <div className="grid">
          {offers.map(p => <Card key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="collection container">
        <h2>👔 For Men</h2>
        <div className="grid">
          {menProducts.map(p => <Card key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="collection container">
        <h2>👗 For Ladies</h2>
        <div className="grid">
          {womenProducts.map(p => <Card key={p.slug} product={p} />)}
        </div>
      </section>

      <Testimonials />

      <section className="cta-section container">
        <h2>Join the TrendyBuyz Community</h2>
        <p>Get exclusive deals and early access to new collections</p>
        <a href="https://youtube.com/@trendybuyz?si=YJEXczstAtYZ89JQ" target="_blank" rel="noopener noreferrer" className="cta-button">Subscribe Now</a>
      </section>
    </main>
  );
}
