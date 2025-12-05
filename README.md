# 🛒 Mini E-Commerce Application

A full-stack e-commerce web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring a modern UI with smooth animations and transitions.

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

## ✨ Features

### 🎯 Core Functionality
- **Product Listing**: Browse all available products in a responsive grid layout
- **Product Details**: View detailed information about each product
- **Shopping Cart**: Add products to cart with real-time count updates
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop devices
- **REST API**: Complete backend API for product management

### 🎨 UI/UX Features
- Smooth page transitions and animations
- Gradient backgrounds and modern design
- Hover effects on interactive elements
- Loading states and error handling
- Sticky navigation bar
- Animated cart badge
- Custom scrollbar styling

## 🚀 Tech Stack

### Frontend
- **React.js** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP requests
- **CSS3** - Styling with animations and transitions
- **Context API** - Global state management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📁 Project Structure

```
ecommerce-app/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── models/
│   │   └── Product.js            # Product schema
│   ├── routes/
│   │   └── productRoutes.js      # API routes
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express server
│   ├── seed.js                   # Database seeding script
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js         # Navigation component
    │   │   ├── Navbar.css
    │   │   ├── ProductCard.js    # Product card component
    │   │   └── ProductCard.css
    │   ├── context/
    │   │   └── CartContext.js    # Cart state management
    │   ├── pages/
    │   │   ├── Home.js           # Home page
    │   │   ├── Home.css
    │   │   ├── ProductDetails.js # Product details page
    │   │   └── ProductDetails.css
    │   ├── App.js                # Main app component
    │   ├── App.css               # Global styles
    │   └── index.js
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### 1️⃣ Clone the Repository
```bash
git clone <your-repo-url>
cd ecommerce-app
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

**Add the following to `.env` file:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
# Or use MongoDB Atlas connection string:
# MONGO_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
```

**Start MongoDB (if using local installation):**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**Seed the database with sample products:**
```bash
node seed.js
```

**Start the backend server:**
```bash
npm run dev
# Server will run on http://localhost:5000
```

### 3️⃣ Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
# App will open on http://localhost:3000
```

## 📡 API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product by ID |
| DELETE | `/api/products/:id` | Delete product by ID |

### Example API Usage

**Get all products:**
```javascript
GET http://localhost:5000/api/products
```

**Get single product:**
```javascript
GET http://localhost:5000/api/products/507f1f77bcf86cd799439011
```

**Create new product:**
```javascript
POST http://localhost:5000/api/products
Content-Type: application/json

{
  "name": "Product Name",
  "price": 99.99,
  "description": "Product description",
  "image": "https://example.com/image.jpg",
  "category": "Electronics",
  "stock": 50
}
```

## 🎨 Database Schema

### Product Model
```javascript
{
  name: String (required),
  price: Number (required),
  description: String (required),
  image: String (required),
  category: String,
  stock: Number (default: 0),
  timestamps: true
}
```

## 🎯 Usage Guide

### For Users
1. **Browse Products**: Visit the home page to see all available products
2. **View Details**: Click "View Details" on any product card
3. **Add to Cart**: Click "Add to Cart" button on the product details page
4. **Cart Count**: See the number of items in your cart in the navbar

### For Developers

**Adding Products via API:**
```bash
# Using curl
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Mouse",
    "price": 49.99,
    "description": "High-precision gaming mouse",
    "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    "category": "Electronics",
    "stock": 60
  }'
```

**Using MongoDB Compass:**
1. Connect to `mongodb://localhost:27017`
2. Select `ecommerce` database
3. Select `products` collection
4. Click "ADD DATA" → "Insert Document"
5. Add your product JSON

## 🎨 Customization

### Changing Colors
Edit the CSS files to customize the color scheme:

**Primary Colors** (in various CSS files):
```css
/* Blue */
#3498db, #2980b9

/* Green */
#27ae60, #229954

/* Dark */
#2c3e50, #34495e

/* Red */
#e74c3c, #c0392b
```

### Adding New Features
1. **Categories Filter**: Add category filtering to the home page
2. **Search**: Implement product search functionality
3. **Pagination**: Add pagination for large product lists
4. **User Authentication**: Add login/signup functionality
5. **Checkout**: Implement a checkout process

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# Restart MongoDB
brew services restart mongodb-community  # macOS
sudo systemctl restart mongod            # Linux
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use a different port in .env
PORT=5001
```

### CORS Issues
Ensure CORS is enabled in `server.js`:
```javascript
app.use(cors());
```

### Products Not Displaying
1. Check backend is running: `http://localhost:5000/api/products`
2. Check MongoDB connection in backend terminal
3. Run seed script: `node seed.js`
4. Check browser console for errors

## 📝 Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
node seed.js       # Seed database with sample data
```

### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
``

### Environment Variables for Production
Update API URLs in frontend for production:
```javascript
// frontend/src/pages/Home.js
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const response = await axios.get(`${API_URL}/api/products`);
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Arif**
- GitHub: (https://github.com/arifaslam2002/)
- LinkedIn: (https://www.linkedin.com/in/arif-a-87b927223/)
- Email: aarifaslam2002@gmail.com.

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Icons from [Lucide React](https://lucide.dev)
- Inspiration from various e-commerce platforms



## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [Node.js Documentation](https://nodejs.org)

---

Made with ❤️ using the MERN Stack
