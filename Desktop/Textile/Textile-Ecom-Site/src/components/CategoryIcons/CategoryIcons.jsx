import React from 'react';
import { Link } from 'react-router-dom';
import { FiGrid } from 'react-icons/fi';
import './CategoryIcons.css';

const categories = [
  { name: 'Women', icon: '👗', path: '/products?category=women' },
  { name: 'Men', icon: '👔', path: '/products?category=men' },
  { name: 'Kids', icon: '👶', path: '/products?category=kids' },
  { name: 'Combo', icon: '📦', path: '/products?category=combo' },
  { name: 'Offers', icon: '🎁', path: '/products?category=offers' },
];

const CategoryIcons = () => {
  return (
    <section className="category-icons-section">
      <div className="container">
        <div className="category-icons-grid">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className="category-icon-item"
            >
              <div className="category-icon">
                <span className="icon-emoji">{category.icon}</span>
              </div>
              <span className="category-name">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryIcons;

