import React, { useState } from 'react';
import './App.css';

const App = () => {
  const initialProducts = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 1200 },
    { id: 2, name: 'T-Shirt', category: 'Clothing', price: 25 },
    { id: 3, name: 'The Great Gatsby', category: 'Books', price: 15 },
    { id: 4, name: 'Smartphone', category: 'Electronics', price: 800 },
    { id: 5, name: 'Jeans', category: 'Clothing', price: 50 },
    { id: 6, name: 'Sapiens', category: 'Books', price: 20 },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);

  const categories = ['All', ...new Set(initialProducts.map(product => product.category))];

  const filteredProducts = selectedCategory === 'All' 
    ? initialProducts 
    : initialProducts.filter(product => product.category === selectedCategory);

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove product from cart
  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // Calculate total price
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Dynamic Product Filter & Cart</h1>
      </header>

      <div className="main-content">
        {/* Product Section */}
        <div className="product-section">
          <h2>Product List</h2>
          
          {/* Category Filter Buttons */}
          <div className="category-filter">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="product-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-icon">
                  {product.category === 'Electronics' && '💻'}
                  {product.category === 'Clothing' && '👕'}
                  {product.category === 'Books' && '📚'}
                </div>
                <h3>{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-price">${product.price}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Cart Section */}
        <div className="cart-section">
          <h2>Shopping Cart</h2>
          
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p className="cart-item-quantity">
                        Quantity: {item.quantity}
                      </p>
                      <p className="cart-item-price">
                        ${item.price} × {item.quantity} = ${item.price * item.quantity}
                      </p>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => handleRemoveFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-total">
                <h3>Total: ${calculateTotal()}</h3>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
