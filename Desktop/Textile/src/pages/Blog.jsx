import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postAPI } from '../services/api';
import './Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadPosts();
  }, [filter]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter !== 'all') {
        params.category = filter;
      }

      const response = await postAPI.getAll(params);
      setPosts(response.data.results || response.data || []);
    } catch (error) {
      console.error('Error loading posts:', error);
      // Mock data fallback
      setPosts(getMockPosts());
    } finally {
      setLoading(false);
    }
  };

  const getMockPosts = () => {
    return [
      {
        id: 1,
        title: 'Latest Fashion Trends for 2024',
        excerpt: 'Discover the hottest fashion trends this season with our curated collection. From bold colors to sustainable fabrics, explore what\'s in style.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
        created_at: '2024-01-15',
        category: 'fashion',
      },
      {
        id: 2,
        title: 'How to Style Your Daily Outfits',
        excerpt: 'Learn the art of mixing and matching to create stunning daily looks. Tips and tricks from fashion experts.',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop',
        created_at: '2024-01-14',
        category: 'styling',
      },
      {
        id: 3,
        title: 'Sustainable Fashion Choices',
        excerpt: 'Make eco-friendly fashion choices that are good for you and the planet. Discover sustainable brands and practices.',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop',
        created_at: '2024-01-13',
        category: 'sustainability',
      },
      {
        id: 4,
        title: 'Winter Collection Preview',
        excerpt: 'Get ready for winter with our latest collection. Cozy sweaters, warm jackets, and stylish accessories.',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop',
        created_at: '2024-01-12',
        category: 'fashion',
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
    <div className="blog-page">
      <div className="container">
        <div className="blog-header">
          <h1 className="page-title">Daily Posts</h1>
          <p className="blog-subtitle">Stay updated with the latest fashion trends, styling tips, and textile news</p>
        </div>

        <div className="blog-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Posts
          </button>
          <button
            className={`filter-btn ${filter === 'fashion' ? 'active' : ''}`}
            onClick={() => setFilter('fashion')}
          >
            Fashion
          </button>
          <button
            className={`filter-btn ${filter === 'styling' ? 'active' : ''}`}
            onClick={() => setFilter('styling')}
          >
            Styling
          </button>
          <button
            className={`filter-btn ${filter === 'sustainability' ? 'active' : ''}`}
            onClick={() => setFilter('sustainability')}
          >
            Sustainability
          </button>
        </div>

        {posts.length > 0 ? (
          <div className="posts-grid">
            {posts.map((post) => (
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
                    <span className="post-category">{post.category || 'General'}</span>
                    <h2 className="post-title">{post.title}</h2>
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
            ))}
          </div>
        ) : (
          <div className="no-posts">
            <p>No posts found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;

