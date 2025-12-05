import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/navbar/Navbar";
import { CartProvider } from "./context/CartContext";
import './App.css';
import Home from './pages/Home/home'
import ProductDetails from "./pages/ProductDetails/ProductDetails";
const App = () => {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
            <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </Router>
    </CartProvider>
  );
};

export default App;
