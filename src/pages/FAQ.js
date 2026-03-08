import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const faqs = [
  {
    id: 1,
    question: 'What is TrendyBuyz?',
    answer: 'TrendyBuyz is a curated shopping platform that aggregates premium fashion and lifestyle products from top retailers like Amazon, Flipkart, and Myntra. We help you discover, compare, and purchase the best products all in one place.'
  },
  {
    id: 2,
    question: 'How do I make a purchase?',
    answer: 'Simply browse our curated collections, select a product you like, and click "Buy Now". You\'ll be directed to the retailer\'s page to complete your purchase directly with them.'
  },
  {
    id: 3,
    question: 'Are the products authentic?',
    answer: 'Yes! We only feature verified products from authorized retailers. Each item in our collection has been carefully vetted for authenticity and quality.'
  },
  {
    id: 4,
    question: 'How can I search for products?',
    answer: 'You can use our search bar at the top of the page to search for specific products, brands, or categories. You can also browse by gender (Men/Ladies), category (Trendy, Hot Deals, Offers), or use our subcategory filters.'
  },
  {
    id: 5,
    question: 'Do you offer free shipping?',
    answer: 'Shipping depends on the retailer and the product. Most items qualify for free shipping based on the retailer\'s policies. Always check the shipping details before completing your purchase.'
  },
  {
    id: 6,
    question: 'What is your return policy?',
    answer: 'Returns are handled directly by the retailer you purchase from. Please check the specific retailer\'s return policy on their website before making your purchase.'
  },
  {
    id: 7,
    question: 'How do I track my order?',
    answer: 'You can track your order directly through the retailer\'s website or app using your order number. Each retailer provides tracking information once your order ships.'
  },
  {
    id: 8,
    question: 'Are there discount codes available?',
    answer: 'Promotional codes and discounts are determined by individual retailers. Check the retailer\'s website for any ongoing offers or use discount codes at checkout.'
  },
  {
    id: 9,
    question: 'How is TrendyBuyz different from shopping directly?',
    answer: 'TrendyBuyz saves you time by curating the best products from multiple retailers in one place. We compare prices, highlight deals, and help you discover new items faster than shopping on individual platforms.'
  },
  {
    id: 10,
    question: 'Can I return items purchased through TrendyBuyz?',
    answer: 'Yes, returns are handled by the retailer you purchased from, not by TrendyBuyz. Follow the return process specified by that retailer.'
  }
];

export default function FAQ() {
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFAQ = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="faq-page">
      <div className="faq-container">
        <section className="faq-header">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about TrendyBuyz and shopping with us.</p>
        </section>

        <div className="faq-list">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`faq-item ${expandedId === faq.id ? 'expanded' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={expandedId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              {expandedId === faq.id && (
                <div className="faq-answer" id={`faq-answer-${faq.id}`}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <section className="faq-cta">
          <h2>Still have questions?</h2>
          <p>Can't find the answer you're looking for? Please contact our support team.</p>
          <Link to="/contact" className="contact-link">Contact Us</Link>
        </section>
      </div>
    </main>
  );
}
