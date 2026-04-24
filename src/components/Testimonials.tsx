'use client';

import { useState, useEffect } from 'react';
import styles from './Testimonials.module.css';

type Review = {
  id: number;
  author: string;
  rating: number;
  text: string;
  photo: string;
  time: string;
};

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch('/api/reviews');
        const data = await response.json();
        setReviews(data.reviews || []);
      } catch (error) {
        console.error('Erro ao carregar reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Auto-rotate carousel a cada 5 segundos
  useEffect(() => {
    if (reviews.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  if (loading) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.title}>Depoimentos de Clientes</h2>
          <div className={styles.loading}>Carregando avaliações...</div>
        </div>
      </section>
    );
  }

  if (reviews.length === 0) {
    return null;
  }

  // Mostrar 3 cards por vez (responsivo)
  const visibleReviews = [
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length],
    reviews[(currentIndex + 2) % reviews.length]
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Depoimentos de Clientes</h2>
        <p className={styles.subtitle}>Veja o que nossos clientes falam sobre nós</p>

        <div className={styles.carousel}>
          <button
            className={styles.arrow}
            onClick={handlePrev}
            aria-label="Review anterior"
          >
            ‹
          </button>

          <div className={styles.grid}>
            {visibleReviews.map((review, index) => (
              <div key={`${review.id}-${index}`} className={styles.card}>
                <div className={styles.header}>
                  <img 
                    src={review.photo} 
                    alt={review.author} 
                    className={styles.avatar}
                    loading="lazy"
                  />
                  <div className={styles.meta}>
                    <h3 className={styles.author}>{review.author}</h3>
                    <span className={styles.date}>{review.time}</span>
                  </div>
                </div>

                <div className={styles.stars}>
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                </div>

                <p className={styles.text}>{review.text}</p>
              </div>
            ))}
          </div>

          <button
            className={styles.arrow}
            onClick={handleNext}
            aria-label="Próxima review"
          >
            ›
          </button>
        </div>

        <div className={styles.dots}>
          {reviews.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir para review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}