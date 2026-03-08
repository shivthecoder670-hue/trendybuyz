import React from 'react';
import './ProductDetailSkeleton.css';

const ProductDetailSkeleton = () => {
  return (
    <main className="product-detail-skeleton">
      <div className="image-section-skeleton skeleton"></div>
      <div className="info-section-skeleton">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-prices"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text short"></div>
      </div>
    </main>
  );
};

export default ProductDetailSkeleton;