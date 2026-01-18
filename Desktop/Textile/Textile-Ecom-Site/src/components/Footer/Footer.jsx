import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Abi Tex Daily</h3>
            <p className="footer-description">
              Your trusted destination for quality textiles and fashion. We bring you
              the latest trends in women's, men's, and kids' clothing with daily offers
              and style inspiration.
            </p>
            <div className="social-links">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FiTwitter />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/products?category=women">Women</Link>
              </li>
              <li>
                <Link to="/products?category=men">Men</Link>
              </li>
              <li>
                <Link to="/products?category=kids">Kids</Link>
              </li>
              <li>
                <Link to="/products?category=combo">Combo</Link>
              </li>
              <li>
                <Link to="/blog">Daily Posts</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <FiMapPin />
                <span>123 Textile Lane, Fashion City, Country</span>
              </li>
              <li>
                <FiMail />
                <a href="mailto:contact@abitexdaily.com">contact@abitexdaily.com</a>
              </li>
              <li>
                <FiPhone />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Legal</h3>
            <ul className="footer-links">
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/reseller">Become a Reseller</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Abi Tex Daily. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

