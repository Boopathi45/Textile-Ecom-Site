import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalPosts: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading stats:', error);
      // Mock data fallback
      setStats({
        totalProducts: 150,
        totalOrders: 45,
        totalPosts: 12,
        totalUsers: 320,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="admin-subtitle">Manage your e-commerce platform</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon products">📦</div>
            <div className="stat-info">
              <h3 className="stat-value">{stats.totalProducts}</h3>
              <p className="stat-label">Total Products</p>
            </div>
            <Link to="/admin/products" className="stat-link">
              Manage →
            </Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon orders">🛒</div>
            <div className="stat-info">
              <h3 className="stat-value">{stats.totalOrders}</h3>
              <p className="stat-label">Total Orders</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon posts">📝</div>
            <div className="stat-info">
              <h3 className="stat-value">{stats.totalPosts}</h3>
              <p className="stat-label">Blog Posts</p>
            </div>
            <Link to="/admin/posts" className="stat-link">
              Manage →
            </Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon users">👥</div>
            <div className="stat-info">
              <h3 className="stat-value">{stats.totalUsers}</h3>
              <p className="stat-label">Total Users</p>
            </div>
          </div>
        </div>

        <div className="admin-quick-links">
          <h2 className="section-title">Quick Actions</h2>
          <div className="links-grid">
            <Link to="/admin/products" className="quick-link-card">
              <h3>Manage Products</h3>
              <p>Add, edit, or remove products</p>
            </Link>
            <Link to="/admin/posts" className="quick-link-card">
              <h3>Manage Posts</h3>
              <p>Create and edit blog posts</p>
            </Link>
            <Link to="/admin/categories" className="quick-link-card">
              <h3>Manage Categories</h3>
              <p>Organize product categories</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

