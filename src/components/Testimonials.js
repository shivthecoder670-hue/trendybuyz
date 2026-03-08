import React, { useState } from 'react';
import './Testimonials.css';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      image: '👩',
      rating: 5,
      text: 'Amazing platform! I found the perfect dress within minutes. Fast shipping and excellent quality!',
    },
    {
      name: 'Rahul Kumar',
      image: '👨',
      rating: 5,
      text: 'Love the price comparison feature. Saved ₹2000 on my purchase! Highly recommended.',
    },
    {
      name: 'Anjali Singh',
      image: '👩',
      rating: 5,
      text: 'Best curated collection I\'ve seen. The verified badge gives me confidence to shop here.',
    },
    {
      name: 'Arjun Verma',
      image: '👨',
      rating: 4,
      text: 'Great experience overall. Love the "Hot Deals" section. Will definitely shop again!',
    },
  ];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="testimonials container">
      <h2>⭐ What Our Customers Say</h2>
      <div className="testimonials-carousel">
        <button className="carousel-button prev-button" onClick={goToPrevious}>
          ❮
        </button>

        <div className="testimonial-slide">
          <div className="testimonial-card">
            <div className="testimonial-header">
              <span className="testimonial-image">{currentTestimonial.image}</span>
              <div>
                <h4>{currentTestimonial.name}</h4>
                <div className="rating">
                  {'⭐'.repeat(currentTestimonial.rating)}
                </div>
              </div>
            </div>
            <p className="testimonial-text">"{currentTestimonial.text}"</p>
          </div>
        </div>

        <button className="carousel-button next-button" onClick={goToNext}>
          ❯
        </button>
      </div>

      <div className="carousel-indicators">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
