# Micro Marketplace App

A full-stack Micro Marketplace application with Web, Backend, and Mobile support. Built with Node.js, Express, MongoDB, React, TypeScript, and React Native.

## Features

### Backend (Node.js + Express + MongoDB)
- JWT Authentication (Register/Login)
- Product CRUD operations
- Search & Pagination
- Add/Remove Favorites
- Input validation
- Password hashing with bcrypt
- Proper HTTP status codes
- Seed data (10 products, 2 users)

### Web App (React + TypeScript + Tailwind CSS)
- Login/Register pages
- Product listing with search & pagination
- Product detail page
- Favorite/unfavorite functionality
- Responsive design
- Creative UI animations

### Mobile App (React Native + Expo)
- Login functionality
- Browse products with search
- View product details
- Favorite/unfavorite products
- Tab navigation

## Project Structure

```
micro-marketplace/
├── backend/          # Node.js + Express API
├── web/             # React web application
├── mobile/          # React Native mobile app
└── README.md        # This file
```

## Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB (local or Atlas)
- npm or yarn

### Test Credentials
```
User 1:
  Email: john@demo.com
  Password: password123

User 2:
  Email: sarah@demo.com
  Password: password123
```

## Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/micromarketplace

# Seed the database
npm run seed

# Start development server
npm run dev
```

The backend will run on `http://localhost:5000`

### API Endpoints

#### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

#### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (with search, pagination, filters) |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create product (auth required) |
| PUT | `/api/products/:id` | Update product (auth required) |
| DELETE | `/api/products/:id` | Delete product (auth required) |

#### Favorites
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/favorites` | Get user's favorites |
| POST | `/api/favorites` | Add to favorites |
| DELETE | `/api/favorites/:productId` | Remove from favorites |
| GET | `/api/favorites/check/:productId` | Check if product is favorited |

### Query Parameters for GET /api/products
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search query for title/description
- `category` - Filter by category
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (createdAt, price)
- `order` - Sort order (asc, desc)

## Web App Setup

```bash
cd web

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start development server
npm run dev
```

The web app will run on `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## Mobile App Setup

```bash
cd mobile

# Install dependencies
npm install

# Start Expo development server
npm start
```

### Running on Device/Simulator
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

### Important: Update API URL
Edit `src/services/api.ts` and update `API_BASE_URL` to your computer's IP address:
```typescript
const API_BASE_URL = 'http://YOUR_IP_ADDRESS:5000/api';
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs (password hashing)
- express-validator (validation)
- CORS

### Web
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- React Router DOM
- Lucide React icons

### Mobile
- React Native
- Expo
- React Navigation
- Axios
- Expo Secure Store

## Creative UI Elements

### Web App
1. **Animated Product Cards** - Hover effects with scale and shadow transitions
2. **Heart Animation** - Favorite button with pulse animation
3. **Gradient Backgrounds** - Modern gradient styling on hero section and buttons
4. **Smooth Transitions** - Page transitions and loading states
5. **Responsive Design** - Mobile-first approach with breakpoints

### Mobile App
1. **Tab Navigation** - Emoji-based tab icons with active state
2. **Pull to Refresh** - Native refresh control on product lists
3. **Card Layout** - Clean product cards with image overlays
4. **Favorite Toggle** - Instant favorite/unfavorite with visual feedback

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/micromarketplace
JWT_SECRET=your-super-secret-key
PORT=5000
NODE_ENV=development
```

### Web (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## Deployment

### Backend
Can be deployed to:
- Heroku
- Railway
- Render
- AWS EC2
- Digital Ocean

### Web App
Can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Mobile App
- Build with `expo build:android` or `expo build:ios`
- Publish to App Store / Play Store

## Screenshots

### Web App
- Login Page: Clean, modern design with demo credentials
- Home: Product grid with search and filters
- Product Detail: Full product information with seller details
- Favorites: Saved products list

### Mobile App
- Login: Simple, user-friendly login screen
- Products: Scrollable product list with search
- Product Detail: Comprehensive product view
- Favorites: Easy access to saved items

## Development Notes

### Code Structure
- **Backend**: MVC pattern with routes, models, and middleware
- **Web**: Component-based architecture with custom hooks
- **Mobile**: Screen-based navigation with context for state management

### Security
- JWT tokens for authentication
- Password hashing with bcrypt
- Input validation on all endpoints
- CORS configuration
- Secure token storage (mobile)

### Performance
- Pagination for large datasets
- Image optimization
- Lazy loading (mobile)
- Efficient re-renders with React best practices

## License

MIT License - feel free to use this project for learning or as a starting point for your own marketplace app!

## Author

Built as a Full Stack Developer Intern Assignment

---

## Troubleshooting

### Backend
- **MongoDB Connection Error**: Ensure MongoDB is running locally or check your connection string
- **Port Already in Use**: Change PORT in .env file

### Web
- **API Not Found**: Check VITE_API_URL in .env matches backend URL
- **CORS Error**: Ensure backend CORS is configured correctly

### Mobile
- **Cannot Connect to API**: Update API_BASE_URL to your computer's IP address
- **Expo Go Not Working**: Ensure phone and computer are on same network
