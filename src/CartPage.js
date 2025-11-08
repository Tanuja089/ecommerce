import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, updateQuantity, removeItem } = useContext(CartContext);

  // Calculate totals
  const totalItems = cart.length; // Number of unique items
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0); // Sum of all quantities
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty. <Link to="/">Shop now!</Link></p>
      ) : (
        <>
          {/* Cart Items */}
          <div className="row g-3">
            {cart.map(item => (
              <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    {/* Product Image */}
                    <img
                        src={`http://localhost:5000${item.image}`}
                        alt={item.name}
                        className="img-fluid rounded mb-3"
                        style={{ height: '150px', objectFit: 'cover' }}
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/150x150/dee2e6/343a40?text=No+Image'; }}
                      />
                    {/* Product Details */}
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">₹{item.price} x {item.quantity} = ₹{item.price * item.quantity}</p>
                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center justify-content-between mt-auto">
                      <div className="d-flex align-items-center gap-2">
                        <button 
                          className="btn btn-sm btn-outline-secondary" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="fw-bold">{item.quantity}</span>
                        <button 
                          className="btn btn-sm btn-outline-secondary" 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="btn btn-sm btn-danger" 
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Section */}
          <div className="row mt-4">
            <div className="col-12">
              <div className="card bg-light shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title">Cart Summary</h5>
                  <div className="row">
                    <div className="col-4">
                      <p className="mb-1 fw-bold">Total Items</p>
                      <p className="text-primary">{totalItems}</p>
                    </div>
                    <div className="col-4">
                      <p className="mb-1 fw-bold">Total Quantity</p>
                      <p className="text-primary">{totalQuantity}</p>
                    </div>
                    <div className="col-4">
                      <p className="mb-1 fw-bold">Total Price</p>
                      <p className="text-success fw-bold">₹{totalPrice}</p>
                    </div>
                  </div>
                  <Link to="/checkout" className="btn btn-success mt-3">Proceed to Checkout</Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
