import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiHeart, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import SearchBar from '../SearchBar/SearchBar';
import CartIcon from '../CartIcon/CartIcon';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(null);
  const { isAuthenticated, user, logout } = useAuth();
  const { wishlistItems } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = {
    Women: ['Dresses', 'Tops', 'Bottoms', 'Accessories'],
    Men: ['Shirts', 'Trousers', 'T-Shirts', 'Accessories'],
    Kids: ['Boys', 'Girls', 'Infants'],
    Combo: ['Sets', 'Bundles', 'Special Offers'],
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const wishlistCount = wishlistItems.length;

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-top">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              <h1>Abi Tex Daily</h1>
            </Link>

            <SearchBar />

            <div className="header-actions">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/wishlist"
                    className="header-icon"
                    aria-label="Wishlist"
                  >
                    <FiHeart />
                    {wishlistCount > 0 && (
                      <span className="icon-badge">{wishlistCount}</span>
                    )}
                  </Link>
                  <CartIcon />
                  <div className="user-menu">
                    <button className="header-icon" aria-label="User menu">
                      <FiUser />
                    </button>
                    <div className="user-dropdown">
                      <div className="user-info">
                        <p className="user-name">{user?.name || user?.email}</p>
                        {user?.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="dropdown-link"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Admin Panel
                          </Link>
                        )}
                        <button
                          className="dropdown-link logout-btn"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary">
                    Sign Up
                  </Link>
                </>
              )}
              <Link to="/reseller" className="btn-reseller reseller-header-btn">
                Become Reseller
              </Link>
            </div>

            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="container">
          <ul className="nav-list">
            <li>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            {Object.entries(categories).map(([category, subcategories]) => (
              <li
                key={category}
                className="dropdown"
                onMouseEnter={() => setIsDropdownOpen(category)}
                onMouseLeave={() => setIsDropdownOpen(null)}
              >
                <Link
                  to={`/products?category=${category.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {category}
                </Link>
                <ul
                  className={`dropdown-menu ${
                    isDropdownOpen === category ? 'open' : ''
                  }`}
                >
                  {subcategories.map((sub) => (
                    <li key={sub}>
                      <Link
                        to={`/products?category=${category.toLowerCase()}&subcategory=${sub.toLowerCase()}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {sub}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li>
              <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)}>
                Daily Posts
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;

