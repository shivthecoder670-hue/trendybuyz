import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About TrendyBuyz</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Policies</h4>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a href="https://www.instagram.com/_trendybuyz_?igsh=MXRiMG45dXhnNmloYg==" target="_blank" rel="noopener noreferrer" className="social-icon"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" className="social-logo" /></a>
            <a href="https://youtube.com/@trendybuyz?si=YJEXczstAtYZ89JQ" target="_blank" rel="noopener noreferrer" className="social-icon"><img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" alt="YouTube" className="social-logo" /></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>TrendyBuyz is reader-supported. We may earn a commission when you buy through our links.</p>
        <p>&copy; {new Date().getFullYear()} TrendyBuyz. All rights reserved.</p>
      </div>
    </footer>
  );
}
