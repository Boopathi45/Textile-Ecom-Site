# Abi Tex Daily - Full Responsive E-commerce Website

A modern, fully responsive e-commerce website built with React.js and Django REST Framework, featuring a complete product catalog, shopping cart, wishlist, daily blog posts, and comprehensive admin panel.

## Features

- 🛍️ **Product Catalog**: Browse products by category with filters and search
- 🛒 **Shopping Cart**: Add products to cart with size/color selection
- ❤️ **Wishlist**: Save favorite products for later
- 📝 **Daily Blog Posts**: Fashion tips, trends, and style guides
- 👥 **User Authentication**: Secure login and registration
- 🏪 **Reseller Program**: Application form for resellers
- 🔧 **Admin Panel**: Complete CRUD operations for products, posts, and categories
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- 🎨 **Modern UI**: Beautiful design inspired by thaathasclothing.com

## Technology Stack

### Frontend
- **React.js** 18.2.0
- **React Router** 6.20.0
- **Context API** for state management
- **Axios** for API calls
- **React Icons** for icons
- **Vite** as build tool

### Backend (Integration Guide Provided)
- **Django** 4.x
- **Django REST Framework**
- **JWT Authentication**
- **PostgreSQL/SQLite**

## Project Structure

```
abi-tex-daily/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── context/          # Context providers
│   │   ├── services/         # API service layer
│   │   └── App.jsx           # Main app component
│   ├── package.json
│   └── vite.config.js
├── backend/
│   └── django_integration_guide.md
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Python 3.8+ (for Django backend)
- Git

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

See the comprehensive [Django Integration Guide](./backend/django_integration_guide.md) for detailed backend setup instructions.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Key Pages

- **Home** (`/`) - Hero banner, featured products, new arrivals, daily posts
- **Products** (`/products`) - Product listing with filters
- **Product Detail** (`/products/:id`) - Product details with image gallery
- **Blog** (`/blog`) - Daily posts listing
- **Blog Post** (`/blog/:id`) - Individual blog post
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration
- **Cart** (`/cart`) - Shopping cart (protected)
- **Wishlist** (`/wishlist`) - Saved products (protected)
- **Reseller** (`/reseller`) - Reseller application form
- **Admin Dashboard** (`/admin`) - Admin panel (admin only)

## API Integration

The frontend is configured to connect to a Django REST API. Update the API base URL in `frontend/src/services/api.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
```

Set the environment variable for production:
```bash
REACT_APP_API_URL=https://your-api-domain.com/api
```

## Features in Detail

### Product Management
- Product listing with pagination
- Category filtering
- Search functionality
- Product detail pages with image galleries
- Size and color selection
- Featured products and new arrivals

### Shopping Cart
- Add/remove products
- Update quantities
- Size and color selection
- Guest cart (localStorage) and authenticated cart (server)

### Wishlist
- Add/remove products
- Persistent across sessions (when logged in)

### Blog System
- Daily posts with categories
- Post filtering
- Rich content support
- Featured images

### Admin Panel
- Dashboard with statistics
- Product CRUD operations
- Post management
- Category management
- User management (via Django admin)

## Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: 768px - 992px
- Large Desktop: > 992px

## Color Scheme

Inspired by thaathasclothing.com:
- Primary Gradient: Warm earth tones (#d4a574, #c8966a, #b8865a)
- Secondary Gradient: Soft pastels (#f5e6d3, #e8d5c4, #dcc4b5)
- Accent: Deep browns (#8b6f47, #7a5f3e, #6a4f35)

## SEO Optimization

- Semantic HTML structure
- Meta tags for description and keywords
- Open Graph tags for social sharing
- Proper heading hierarchy
- Alt texts for images
- Clean URL structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Frontend Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting service

### Backend Deployment

See Django integration guide for deployment instructions (Heroku, AWS, DigitalOcean, etc.)

## Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.

## Acknowledgments

- Design inspiration from thaathasclothing.com
- Icons from React Icons
- Fonts from Google Fonts (Poppins)

