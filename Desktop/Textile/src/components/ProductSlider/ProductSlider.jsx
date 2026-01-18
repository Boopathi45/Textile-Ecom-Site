import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProductCard from '../ProductCard/ProductCard';
import './ProductSlider.css';

const ProductSlider = ({ products, title = 'Featured Products' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(4);

  useEffect(() => {
    const updateItemsToShow = () => {
      const width = window.innerWidth;
      if (width < 480) {
        setItemsToShow(1);
      } else if (width < 768) {
        setItemsToShow(2);
      } else if (width < 992) {
        setItemsToShow(3);
      } else {
        setItemsToShow(4);
      }
    };

    updateItemsToShow();
    window.addEventListener('resize', updateItemsToShow);
    return () => window.removeEventListener('resize', updateItemsToShow);
  }, []);

  if (!products || products.length === 0) {
    return (
      <section className="product-slider-section">
        <div className="container">
          <h2 className="section-title">{title}</h2>
          <p className="no-products">No products available</p>
        </div>
      </section>
    );
  }

  const maxIndex = Math.max(0, products.length - itemsToShow);
  const visibleProducts = products.slice(currentIndex, currentIndex + itemsToShow);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="product-slider-section">
      <div className="container">
        <div className="slider-header">
          <h2 className="section-title">{title}</h2>
          {products.length > itemsToShow && (
            <div className="slider-controls">
              <button
                className="slider-btn"
                onClick={prevSlide}
                aria-label="Previous products"
              >
                <FiChevronLeft />
              </button>
              <button
                className="slider-btn"
                onClick={nextSlide}
                aria-label="Next products"
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>
        <div className="product-slider">
          <div
            className="product-slider-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)`,
            }}
          >
            {products.map((product) => (
              <div key={product.id} className="slider-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
        {products.length > itemsToShow && (
          <div className="slider-dots">
            {Array.from({ length: Math.ceil(products.length / itemsToShow) }).map(
              (_, index) => (
                <button
                  key={index}
                  className={`slider-dot ${Math.floor(currentIndex / itemsToShow) === index ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(index * itemsToShow)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSlider;

