import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';
import Card from '../components/Card';
import './Search.css';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const products = useFetchProducts('search', query);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [query]);

  return (
    <main className="search-page">
      <div className="search-container">
        <h1>🔍 Search Results</h1>
        <p className="search-query">Results for: <strong>"{query}"</strong></p>
        
        <div className="results-info">
          <span className="result-count">
            Found {products.length} product{products.length !== 1 ? 's' : ''}
          </span>
        </div>

        <div className="grid">
          {products.length > 0 ? (
            products.map(p => <Card key={p.slug} product={p} />)
          ) : (
            <div className="no-results">
              <p className="no-results-icon">😟</p>
              <p className="no-results-text">No products found matching "{query}"</p>
              <p className="no-results-suggestion">Try searching with different keywords</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
