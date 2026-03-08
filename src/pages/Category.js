import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';
import Card from '../components/Card';
import './Category.css';

export default function Category() {
  const { category } = useParams();
  // The first argument to useFetchProducts seems to be the fetch type.
  const products = useFetchProducts('category', category);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);

  return (
    <main className="category-page">
      <div className="category-container">
        <h1>{category.charAt(0).toUpperCase() + category.slice(1)}</h1>
        <div className="grid">
          {products.map(p => <Card key={p.slug} product={p} />)}
        </div>
      </div>
    </main>
  );
}
