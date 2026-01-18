import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postAPI } from '../services/api';
import './BlogPost.css';

const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const response = await postAPI.getById(id);
      setPost(response.data);
    } catch (error) {
      console.error('Error loading post:', error);
      // Mock data fallback
      setPost(getMockPost());
    } finally {
      setLoading(false);
    }
  };

  const getMockPost = () => ({
    id: parseInt(id),
    title: 'Latest Fashion Trends for 2024',
    content: `
      <p>Fashion is constantly evolving, and 2024 brings exciting new trends that blend comfort with style. This year, we're seeing a shift towards sustainable fashion choices, bold color palettes, and versatile pieces that can transition from day to night.</p>
      
      <h2>Sustainable Fashion</h2>
      <p>One of the most significant trends this year is the focus on sustainability. Consumers are becoming more conscious about their fashion choices, opting for eco-friendly materials and ethical production practices. Brands are responding by offering more sustainable options, from organic cotton to recycled materials.</p>
      
      <h2>Bold Colors and Patterns</h2>
      <p>2024 is all about making a statement. Bold, vibrant colors are making a comeback, along with eye-catching patterns and prints. Don't be afraid to experiment with color combinations and mix different patterns for a unique look.</p>
      
      <h2>Versatile Wardrobe Essentials</h2>
      <p>Investing in versatile pieces that can be styled multiple ways is key this year. Look for items that can be dressed up or down, layered for different seasons, and mixed and matched to create various outfits.</p>
      
      <p>At Abi Tex Daily, we're committed to bringing you the latest trends while maintaining quality and sustainability. Explore our collection to find pieces that reflect your personal style and values.</p>
    `,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop',
    created_at: '2024-01-15',
    category: 'fashion',
  });

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container">
        <div className="post-not-found">
          <h2>Post not found</h2>
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <div className="container">
        <Link to="/blog" className="back-link">
          ← Back to Posts
        </Link>

        <article className="blog-post">
          <div className="post-header">
            <span className="post-category">{post.category || 'General'}</span>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-meta">
              <span className="post-date">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>

          {post.image && (
            <div className="post-image-wrapper">
              <img
                src={post.image}
                alt={post.title}
                className="post-featured-image"
              />
            </div>
          )}

          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: post.content || post.excerpt }}
          />
        </article>

        <div className="post-navigation">
          <Link to="/blog" className="btn-secondary">
            View All Posts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;

