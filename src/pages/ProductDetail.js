import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';
import PriceMatch from '../components/PriceMatch';
import ProductDetailSkeleton from '../components/ProductDetailSkeleton';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  // Fetching a single product by its slug is more efficient than fetching all products in a category and then searching.
  // This assumes `useFetchProducts` can be adapted to handle a 'slug' type.
  const products = useFetchProducts('slug', slug);
  const product = products[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return <ProductDetailSkeleton />;
  }

  return (
    <main className="product-detail">
      <div className="image-section">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="info-section">
        <h1>{product.name}</h1>
        {product.verified && <span className="verified-inline">✔ Verified product</span>}
        <PriceMatch product={product} />
        <p className="description">{product.description || 'This is a curated item handpicked by TrendyBuyz editorial.'}</p>
      </div>
    </main>
  );
}
