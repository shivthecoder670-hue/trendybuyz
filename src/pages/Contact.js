import React, { useState, useEffect } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Hide submission message if user starts typing again
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "917483567640";
    const message = `*New Contact Request*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n*Message:* ${formData.message}`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');

    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="contact-page">
      <div className="contact-container">
        <section className="contact-header">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </section>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            
            <div className="info-card">
              <h3>📧 Email</h3>
              <p><a href="mailto:shivthebest4@gmail.com">shivthebest4@gmail.com</a></p>
            </div>

            <div className="info-card">
              <h3>💬 Social Media</h3>
              <p>Follow us on social media for updates and exclusive deals</p>
              <div className="social-links">
                <a href="https://www.instagram.com/_trendybuyz_?igsh=MXRiMG45dXhnNmloYg==" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://youtube.com/@trendybuyz?si=YJEXczstAtYZ89JQ" target="_blank" rel="noopener noreferrer">YouTube</a>
              </div>
            </div>

            <div className="info-card">
              <h3>🕐 Response Time</h3>
              <p>We typically respond within 24 hours during business days.</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {isSubmitted && (
              <div className="success-message">
                Thank you for your message! We'll get back to you soon.
              </div>
            )}
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </main>
  );
}
