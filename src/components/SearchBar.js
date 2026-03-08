import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const RECOMMENDATIONS = [
  'Men', 'Women', 'Ladies', 'Shirts', 'Jeans', 'Sneakers', 'Accessories',
  'Trendy', 'Hot Deals', 'Offers', 'Dresses', 'Jackets', 'Shoes', 'Watches',
  'Summer', 'Winter', 'Casual', 'Formal'
];

export default function SearchBar() {
  const [search, setSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
      setSearch('');
      setShowSuggestions(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    
    if (value.length > 1) {
      const filtered = RECOMMENDATIONS.filter(item => 
        item.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearch(suggestion);
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setSearch('');
    setShowSuggestions(false);
  };

  return (
    <div className="search-wrapper" ref={searchRef}>
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleChange}
          className="search-input"
          onFocus={() => {
            if (search.length > 1) setShowSuggestions(true);
          }}
        />
        <button type="submit" className="search-btn">🔍</button>
      </form>
      
      {showSuggestions && filteredSuggestions.length > 0 && (
        <ul className="suggestions-list">
          {filteredSuggestions.map((suggestion, index) => (
            <li 
              key={index} 
              onClick={() => handleSuggestionClick(suggestion)}
              className="suggestion-item"
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
