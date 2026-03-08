import React from 'react';
import AffiliateManager from '../utils/AffiliateManager';
import './PriceMatch.css';

export default function PriceMatch({ product }) {
  const links = AffiliateManager.getLinks(product.slug);
  // links = { amazon: { price, url }, flipkart: {...}, myntra: {...} }
  return (
    <div className="price-match">
      {Object.entries(links).map(([store, data]) => (
        <div key={store} className="store-block">
          <span className="store-name">{store}</span>
          <span className="store-price">{data.price}</span>
          <a href={data.url} target="_blank" rel="noopener noreferrer" className="cta">
            Buy Now
          </a>
        </div>
      ))}
    </div>
  );
}
