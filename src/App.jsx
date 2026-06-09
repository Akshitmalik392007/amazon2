import React, { useState } from 'react';
import './App.css';

// 16 Products ka data (Scroll karne ke liye)
const productsData = [
  { id: 1, name: "Premium Wireless Headphones", price: 1999, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 2, name: "Smart Fitness Watch", price: 2999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 3, name: "Men's Denim Jacket", price: 1499, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" },
  { id: 4, name: "Running Sports Shoes", price: 2499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 5, name: "DSLR Camera Lens", price: 8500, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
  { id: 6, name: "Silver Laptop", price: 45000, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { id: 7, name: "Latest Smartphone", price: 15999, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { id: 8, name: "Travel Backpack", price: 1200, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { id: 9, name: "Classic Sunglasses", price: 899, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
  { id: 10, name: "Luxury Perfume", price: 1550, image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500" },
  { id: 11, name: "Coffee Mug", price: 250, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500" },
  { id: 12, name: "Desk Plant", price: 350, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500" },
  { id: 13, name: "Gaming Mouse", price: 1100, image: "https://images.unsplash.com/photo-1527814050087-151f9ce560e8?w=500" },
  { id: 14, name: "Mechanical Keyboard", price: 2200, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500" },
  { id: 15, name: "Thermos Water Bottle", price: 600, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
  { id: 16, name: "Spiral Notebook", price: 150, image: "https://images.unsplash.com/photo-1531346878377-244bb7cb1478?w=500" }
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
    alert("Item added to cart successfully!");
  };

  

  return (
    <div className="app-container">
      
      {/* Navbar Section */}
      <nav className="navbar">
        <div className="logo">Amazon.in</div>
        <div className="search-bar">
          <input type="text" placeholder="Search Amazon.in" />
          <button>🔍</button>
        </div>
        <div className="nav-buttons">
          <button className="nav-btn">Home</button>
          <button className="nav-btn">Orders</button>
          <button className="nav-btn cart-btn">🛒 Cart ({cartCount})</button>
          
        </div>
      </nav>

      {/* Sale is Live Banner */}
      <div className="sale-banner">
        <div className="banner-text">
          <h1>Mega Deal Days</h1>
          <p>5-9 June</p>
        </div>
        <div className="banner-title">
          <h2>Sale is Live</h2>
          <p>Up to 75% off on top categories</p>
        </div>
      </div>

      {/* Products Grid Section */}
      <div className="product-container">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">₹{product.price}</p>
            <button className="add-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <p>&copy; 2026 Amazon E-Commerce Project. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;