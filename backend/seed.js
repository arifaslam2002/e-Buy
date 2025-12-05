const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./model/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    stock: 50
  },
  {
    name: 'Smart Watch',
    price: 199.99,
    description: 'Fitness tracking smartwatch with heart rate monitor',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    stock: 30
  },
  {
    name: 'Laptop Backpack',
    price: 49.99,
    description: 'Durable backpack with laptop compartment',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
    stock: 100
  },
  {
    name: 'Bluetooth Speaker',
    price: 59.99,
    description: 'Portable waterproof Bluetooth speaker with 12-hour battery life',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Electronics',
    stock: 75
  },
  {
    name: 'Running Shoes',
    price: 89.99,
    description: 'Comfortable running shoes with excellent cushioning',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Footwear',
    stock: 120
  },
  {
    name: 'Coffee Maker',
    price: 129.99,
    description: 'Programmable coffee maker with thermal carafe',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    category: 'Home Appliances',
    stock: 40
  },

  // ---- NEW PRODUCTS ADDED BELOW ----

  {
    name: "Gaming Keyboard",
    price: 59.99,
    description: "RGB mechanical gaming keyboard with blue switches",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    category: "Electronics",
    stock: 80
  },
  {
    name: "4K LED Monitor",
    price: 299.99,
    description: "Ultra HD 27-inch LED monitor for gaming and work",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    category: "Electronics",
    stock: 25
  },
  {
    name: "Office Chair",
    price: 149.99,
    description: "Ergonomic chair with lumbar support",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db0f5e?w=500",
    category: "Furniture",
    stock: 60
  },
  {
    name: "Electric Kettle",
    price: 39.99,
    description: "Stainless steel electric kettle with auto shut-off",
    image: "https://images.unsplash.com/photo-1606813907291-6b67f9070a69?w=500",
    category: "Home Appliances",
    stock: 90
  },
  {
    name: "Sunglasses",
    price: 24.99,
    description: "UV-protected stylish sunglasses for men and women",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
    category: "Fashion",
    stock: 200
  },
  {
    name: "Men's Leather Wallet",
    price: 29.99,
    description: "Premium leather wallet with multiple compartments",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Fashion",
    stock: 150
  },
  {
    name: "Wireless Mouse",
    price: 19.99,
    description: "Smooth and lightweight mouse with 2.4 GHz wireless connection",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500",
    category: "Electronics",
    stock: 300
  },
  {
    name: "Yoga Mat",
    price: 22.99,
    description: "Non-slip yoga mat for workouts and meditation",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=500",
    category: "Fitness",
    stock: 250
  },
  {
    name: "Water Bottle",
    price: 14.99,
    description: "Insulated stainless steel water bottle",
    image: "https://images.unsplash.com/photo-1602143407151-71147f01f0de?w=500",
    category: "Fitness",
    stock: 400
  },
  {
    name: "Wireless Earbuds",
    price: 49.99,
    description: "Bluetooth earbuds with long battery life",
    image: "https://images.unsplash.com/photo-1588422333077-6a5a8d1a0c0c?w=500",
    category: "Electronics",
    stock: 180
  },
  {
    name: "Table Lamp",
    price: 34.99,
    description: "LED table lamp with brightness adjustment",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    category: "Home Decor",
    stock: 95
  },
  {
    name: "Backlit Keyboard",
    price: 45.99,
    description: "Silent keys with white LED backlight",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500",
    category: "Electronics",
    stock: 110
  },
  {
    name: "Portable Fan",
    price: 19.99,
    description: "USB rechargeable portable fan",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500",
    category: "Home Appliances",
    stock: 130
  }
];
const seedProducts = async () => {
  try {
    await Product.deleteMany(); // Clear existing products
    await Product.insertMany(sampleProducts);
    console.log('✅ Data seeded successfully!');
    console.log(`📦 Added ${sampleProducts.length} products`);
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedProducts();