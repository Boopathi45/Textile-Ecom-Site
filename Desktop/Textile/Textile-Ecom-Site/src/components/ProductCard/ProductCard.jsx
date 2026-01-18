import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    const result = await addToCart(product.id, product.sizes?.[0], product.colors?.[0], 1);
    if (result.success) {
      alert('Product added to cart!');
    } else {
      alert(result.error || 'Failed to add to cart');
    }
  };

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      alert('Please login to add items to wishlist');
      return;
    }

    if (inWishlist) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product.id);
    }
  };

  const imageUrl = imageError 
    ? 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop'
    : product.image || product.images?.[0] || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop';

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-link">
        <div className="product-image-container">
          <img
            src={imageUrl}
            alt={product.name}
            className="product-image"
            onError={() => setImageError(true)}
            loading="lazy"
          />
          {product.featured && <span className="product-badge">Featured</span>}
          {product.on_sale && (
            <span className="product-badge sale-badge">
              {product.discount_percentage ? `-${product.discount_percentage}%` : 'Sale'}
            </span>
          )}
          <div className="product-actions">
            <button
              className="product-action-btn"
              onClick={handleWishlistToggle}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <FiHeart className={inWishlist ? 'filled' : ''} />
            </button>
            <button
              className="product-action-btn"
              onClick={handleAddToCart}
              aria-label="Add to cart"
            >
              <FiShoppingCart />
            </button>
          </div>
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price">
            {product.on_sale && product.original_price && (
              <span className="original-price">₹{product.original_price}</span>
            )}
            <span className="current-price">₹{product.price}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

