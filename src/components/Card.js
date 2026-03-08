import React from 'react';
import { Link } from 'react-router-dom';
import './Card.css';
import VerifiedBadge from './VerifiedBadge';

export default function Card({ product }) {
  const to = `/collections/${product.category || 'all'}/${product.slug}`;
  
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) stars += '✨';
    return stars;
  };

  return (
    <div className="product-card-wrapper">
      <Link to={to} className="product-card">
        <div className="image-wrapper">
          <img src={product.image} alt={product.name} />
          {product.verified && <VerifiedBadge />}
          {product.discount && (
            <div className="discount-badge">{product.discount} OFF</div>
          )}
          {product.source && (
            <div className="source-badge">{product.source}</div>
          )}
        </div>
        <div className="card-details">
          <h3>{product.name}</h3>
          <p className="card-description">{product.description}</p>
          
          {/* Price section */}
          <div className="price-section">
            <span className="price">{product.price}</span>
            {product.originalPrice && (
              <span className="original-price">{product.originalPrice}</span>
            )}
          </div>

          {/* Colors available */}
          {product.colors && product.colors.length > 0 && (
            <div className="colors-section">
              <span className="colors-label">Colors:</span>
              <div className="colors-list">
                {product.colors.slice(0, 3).map((color, idx) => (
                  <span key={idx} className="color-tag">{color}</span>
                ))}
                {product.colors.length > 3 && (
                  <span className="color-tag more">+{product.colors.length - 3}</span>
                )}
              </div>
            </div>
          )}

          {/* Rating and reviews */}
          <div className="card-rating">
            <span className="stars">{renderStars(product.rating)}</span>
            <span className="rating-text">{product.rating} • {product.reviews} reviews</span>
          </div>

          {/* Delivery info */}
          {product.delivery && (
            <div className="delivery-info">✓ {product.delivery}</div>
          )}
        </div>
      </Link>
      <Link to={to} className="buy-button">Buy Now</Link>
    </div>
  );
}
