import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';
import Card from '../components/Card';
import './Gender.css';

// Define subcategories for men and women outside the component to prevent re-creation on each render.
const subcategories = {
  men: [
    { id: 'shirts', label: '👕 Shirts' },
    { id: 'jeans', label: '👖 Jeans' },
    { id: 'sneakers', label: '👟 Sneakers' },
    { id: 'accessories', label: '⌚ Accessories' },
  ],
  women: [
    { id: 'shirts', label: '👚 Shirts' },
    { id: 'jeans', label: '👖 Jeans' },
    { id: 'sneakers', label: '👠 Sneakers' },
    { id: 'accessories', label: '💎 Accessories' },
  ],
};

export default function Gender() {
  const location = useLocation();
  const gender = location.pathname === '/men' ? 'men' : 'women';
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const products = useFetchProducts('gender', gender, selectedSubcategory);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [gender]);

  const currentSubcategories = subcategories[gender];
  const title = gender === 'men' ? "Men's Collection" : "Ladies' Collection";
  const emoji = gender === 'men' ? '👔' : '👗';

  return (
    <main className="gender-page">
      <div className="gender-container">
        <h1>{emoji} {title}</h1>
        <p className="subtitle">Curated selection of premium products for {gender}</p>
        
        {/* Category Filter Section */}
        <div className="category-filter">
          <button
            className={`category-button ${!selectedSubcategory ? 'active' : ''}`}
            onClick={() => setSelectedSubcategory(null)}
          >
            All Categories
          </button>
          {currentSubcategories.map((cat) => (
            <button
              key={cat.id}
              className={`category-button ${selectedSubcategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedSubcategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid">
          {products.length > 0 ? (
            products.map(p => <Card key={p.slug} product={p} />)
          ) : (
            <p className="no-products">No products found for this selection.</p>
          )}
        </div>
      </div>
    </main>
  );
}
