import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import './CartIcon.css';

const CartIcon = () => {
  const { getCartCount } = useCart();
  const count = getCartCount();

  return (
    <Link to="/cart" className="cart-icon" aria-label="Shopping Cart">
      <FiShoppingCart />
      {count > 0 && <span className="cart-badge">{count}</span>}
    </Link>
  );
};

export default CartIcon;

