import React from 'react';
import './CardSkeleton.css';

export default function CardSkeleton() {
  return (
    <div className="card-skeleton">
      <div className="skeleton-image"></div>
      <div className="skeleton-text"></div>
      <div className="skeleton-text short"></div>
    </div>
  );
}