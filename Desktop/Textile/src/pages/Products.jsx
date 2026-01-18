import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../services/api';
import ProductCard from '../components/ProductCard/ProductCard';
import './Products.css';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    subcategory: searchParams.get('subcategory') || '',
    search: searchParams.get('search') || '',
    sort: 'newest',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data.results || response.data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      
      if (filters.category) params.category = filters.category;
      if (filters.subcategory) params.subcategory = filters.subcategory;
      if (filters.search) params.search = filters.search;
      if (filters.minPrice) params.min_price = filters.minPrice;
      if (filters.maxPrice) params.max_price = filters.maxPrice;
      if (filters.sort) params.ordering = getSortOrder(filters.sort);

      const response = await productAPI.getAll(params);
      setProducts(response.data.results || response.data || []);
    } catch (error) {
      console.error('Error loading products:', error);
      // Mock data fallback
      setProducts(getMockProducts());
    } finally {
      setLoading(false);
    }
  };

  const getSortOrder = (sort) => {
    switch (sort) {
      case 'price-low':
        return 'price';
      case 'price-high':
        return '-price';
      case 'name':
        return 'name';
      case 'newest':
      default:
        return '-created_at';
    }
  };

  const getMockProducts = () => {
    const productImages = [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1539533018447-63fc9999f093?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=500&fit=crop',
    ];
    return Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      name: `Product ${i + 1}`,
      price: Math.floor(Math.random() * 2000) + 500,
      image: productImages[i % productImages.length],
      on_sale: Math.random() > 0.7,
      original_price: Math.floor(Math.random() * 2500) + 1000,
    }));
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className="products-sidebar">
            <h2 className="sidebar-title">Filters</h2>

            {/* Category Filter */}
            <div className="filter-group">
              <h3 className="filter-title">Category</h3>
              <select
                className="filter-select"
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="women">Women</option>
                <option value="men">Men</option>
                <option value="kids">Kids</option>
                <option value="combo">Combo</option>
                <option value="offers">Offers</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="filter-group">
              <h3 className="filter-title">Price Range</h3>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  className="price-input"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="price-input"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </div>
            </div>

            {/* Sort */}
            <div className="filter-group">
              <h3 className="filter-title">Sort By</h3>
              <select
                className="filter-select"
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            <button
              className="btn-secondary clear-filters"
              onClick={() => setFilters({
                category: '',
                subcategory: '',
                search: '',
                sort: 'newest',
                minPrice: '',
                maxPrice: '',
              })}
            >
              Clear Filters
            </button>
          </aside>

          {/* Products Grid */}
          <main className="products-main">
            <div className="products-header">
              <h1 className="page-title">
                {filters.search ? `Search Results for "${filters.search}"` : 'All Products'}
              </h1>
              <p className="products-count">{products.length} products found</p>
            </div>

            {products.length > 0 ? (
              <div className="products-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="no-products">
                <p>No products found matching your criteria.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;

