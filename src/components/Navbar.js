import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar glass">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <img src="/Logo.png" alt="TrendyBuyz - Elevate Your Style. Online." className="logo-image" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/men">Men</Link></li>
          <li><Link to="/ladies">Ladies</Link></li>
          <li><Link to="/collections/trendy">Trendy</Link></li>
          <li><Link to="/collections/hot-deals">Hot Deals</Link></li>
          <li><Link to="/collections/offers">Offers</Link></li>
        </ul>
        <SearchBar />
      </div>
    </nav>
  );
}
