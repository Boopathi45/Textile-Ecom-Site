import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, postAPI } from '../services/api';
import ProductSlider from '../components/ProductSlider/ProductSlider';
import CategoryIcons from '../components/CategoryIcons/CategoryIcons';
import ProductCard from '../components/ProductCard/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      
      // Load featured products
      try {
        const featuredResponse = await productAPI.getFeatured();
        setFeaturedProducts(featuredResponse.data.results || featuredResponse.data || []);
      } catch (error) {
        console.error('Error loading featured products:', error);
        // Use mock data if API fails
        setFeaturedProducts(getMockProducts().slice(0, 8));
      }

      // Load new arrivals
      try {
        const newArrivalsResponse = await productAPI.getNewArrivals();
        setNewArrivals(newArrivalsResponse.data.results || newArrivalsResponse.data || []);
      } catch (error) {
        console.error('Error loading new arrivals:', error);
        setNewArrivals(getMockProducts().slice(0, 8));
      }

      // Load latest posts
      try {
        const postsResponse = await postAPI.getLatest(3);
        setLatestPosts(postsResponse.data.results || postsResponse.data || []);
      } catch (error) {
        console.error('Error loading posts:', error);
        setLatestPosts(getMockPosts().slice(0, 3));
      }
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock data fallback
  const getMockProducts = () => {
    return [
      { id: 1, name: 'Elegant Cotton Dress', price: 1299, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop', featured: true },
      { id: 2, name: 'Classic Men Shirt', price: 899, image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop', featured: true },
      { id: 3, name: 'Kids Combo Set', price: 1599, image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=500&fit=crop', featured: true },
      { id: 4, name: 'Designer Saree', price: 2499, image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop', on_sale: true, original_price: 2999 },
      { id: 5, name: 'Casual T-Shirt', price: 599, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop' },
      { id: 6, name: 'Formal Trousers', price: 1199, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop' },
      { id: 7, name: 'Summer Collection Top', price: 799, image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop' },
      { id: 8, name: 'Winter Jacket', price: 1999, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop' },
    ];
  };

  const getMockPosts = () => {
    return [
      {
        id: 1,
        title: 'Latest Fashion Trends for 2024',
        excerpt: 'Discover the hottest fashion trends this season with our curated collection...',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
        created_at: '2024-01-15',
      },
      {
        id: 2,
        title: 'How to Style Your Daily Outfits',
        excerpt: 'Learn the art of mixing and matching to create stunning daily looks...',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop',
        created_at: '2024-01-14',
      },
      {
        id: 3,
        title: 'Sustainable Fashion Choices',
        excerpt: 'Make eco-friendly fashion choices that are good for you and the planet...',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop',
        created_at: '2024-01-13',
      },
    ];
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero/Banner Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="container">
            <div className="hero-text">
              <h1 className="hero-title">Welcome to Abi Tex Daily</h1>
              <p className="hero-subtitle">
                Discover the latest in fashion and textiles. Quality products for Women, Men, and Kids.
              </p>
              <div className="hero-cta">
                <Link to="/products" className="btn-primary">
                  Shop Now
                </Link>
                <Link to="/reseller" className="btn-reseller">
                  Become a Reseller
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=600&fit=crop"
            alt="Abi Tex Daily Banner"
            loading="eager"
          />
        </div>
      </section>

      {/* Quick Category Navigation */}
      <CategoryIcons />

      {/* Featured Products Slider */}
      {featuredProducts.length > 0 && (
        <ProductSlider products={featuredProducts} title="Featured Products" />
      )}

      {/* New Arrivals Grid */}
      <section className="new-arrivals-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">New Arrivals</h2>
            <Link to="/products?new_arrivals=true" className="view-all-link">
              View All →
            </Link>
          </div>
          <div className="products-grid">
            {newArrivals.length > 0 ? (
              newArrivals.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="no-products">No new arrivals at the moment</p>
            )}
          </div>
        </div>
      </section>

      {/* Daily Style / Posts Section */}
      <section className="daily-posts-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Daily Style / Posts</h2>
            <Link to="/blog" className="view-all-link">
              View All Posts →
            </Link>
          </div>
          <div className="posts-grid">
            {latestPosts.length > 0 ? (
              latestPosts.map((post) => (
                <article key={post.id} className="post-card">
                  <Link to={`/blog/${post.id}`} className="post-link">
                    <div className="post-image-container">
                      <img
                        src={post.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop'}
                        alt={post.title}
                        className="post-image"
                        loading="lazy"
                      />
                    </div>
                    <div className="post-content">
                      <h3 className="post-title">{post.title}</h3>
                      <p className="post-excerpt">{post.excerpt}</p>
                      <div className="post-meta">
                        <span className="post-date">
                          {new Date(post.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                        <span className="read-more">Read More →</span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))
            ) : (
              <p className="no-posts">No posts available at the moment</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

