// import React, { useState, useContext } from 'react';
// import { CartContext } from './CartContext';
// import { Link } from 'react-router-dom';

// const CheckoutPage = () => {
//   const { cart } = useContext(CartContext);
//   const [form, setForm] = useState({ name: '', email: '' });
//   const [showModal, setShowModal] = useState(false);
//   const [orderId, setOrderId] = useState(null);

//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Generate a mock order ID
//     const newOrderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
//     setOrderId(newOrderId);
//     setShowModal(true);
//   };

//   const handleCloseModal = () => {
//     setShowModal(false);
//     // Optionally, clear cart or redirect after closing
//   };

//   return (
//     <div className="checkout-page bg-light min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', backgroundSize: 'cover' }}>
//       <div className="container py-5">
//         <div className="row justify-content-center">
//           <div className="col-12 col-md-8 col-lg-6">
//             <div className="card shadow-lg border-0 rounded-lg overflow-hidden">
//               {/* Header with Icon */}
//               <div className="card-header bg-primary text-white text-center py-4">
//                 <i className="bi bi-credit-card-fill fs-1 mb-2"></i>
//                 <h3 className="mb-0">Checkout</h3>
//                 <p className="mb-0">Complete your purchase</p>
//               </div>

//               <div className="card-body p-4">
//                 {/* Cart Summary Preview */}
//                 <div className="mb-4">
//                   <h5 className="text-center mb-3">Order Summary</h5>
//                   <div className="bg-light p-3 rounded">
//                     {cart.map(item => (
//                       <div key={item.id} className="d-flex justify-content-between align-items-center mb-2">
//                         <span>{item.name} (x{item.quantity})</span>
//                         <span className="fw-bold">₹{item.price * item.quantity}</span>
//                       </div>
//                     ))}
//                     <hr />
//                     <div className="d-flex justify-content-between">
//                       <span className="fw-bold">Total</span>
//                       <span className="fw-bold text-success">₹{total}</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Checkout Form */}
//                 <form onSubmit={handleSubmit}>
//                   <div className="mb-3">
//                     <label htmlFor="name" className="form-label fw-bold">
//                       <i className="bi bi-person-fill me-2"></i>Full Name
//                     </label>
//                     <input
//                       type="text"
//                       className="form-control form-control-lg"
//                       id="name"
//                       placeholder="Enter your full name"
//                       value={form.name}
//                       onChange={(e) => setForm({ ...form, name: e.target.value })}
//                       required
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <label htmlFor="email" className="form-label fw-bold">
//                       <i className="bi bi-envelope-fill me-2"></i>Email Address
//                     </label>
//                     <input
//                       type="email"
//                       className="form-control form-control-lg"
//                       id="email"
//                       placeholder="Enter your email"
//                       value={form.email}
//                       onChange={(e) => setForm({ ...form, email: e.target.value })}
//                       required
//                     />
//                   </div>
//                   <button type="submit" className="btn btn-success btn-lg w-100 shadow-sm">
//                     <i className="bi bi-check-circle-fill me-2"></i>Submit Order
//                   </button>
//                 </form>

//                 {/* Back to Cart Link */}
//                 <div className="text-center mt-3">
//                   <Link to="/cart" className="text-decoration-none">
//                     <i className="bi bi-arrow-left me-1"></i>Back to Cart
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Receipt Modal */}
//       {showModal && (
//         <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
//           <div className="modal-dialog modal-lg modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-success text-white">
//                 <h5 className="modal-title">
//                   <i className="bi bi-receipt me-2"></i>Order Receipt
//                 </h5>
//                 <button type="button" className="btn-close btn-close-white" onClick={handleCloseModal}></button>
//               </div>

//               <div className="modal-body p-4">
//  <div className="text-center>
import React, { useState, useContext } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CheckoutPage = () => {
  const { cart, fetchCart } = useContext(CartContext);
  const [form, setForm] = useState({ name: '', email: '' });
  const [showModal, setShowModal] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/checkout', { cartItems: cart });
      setReceipt(response.data);
      setShowModal(true);
      fetchCart(); // Clear cart after checkout
    } catch (err) {
      console.error('Checkout failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="checkout-page bg-light min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', backgroundSize: 'cover' }}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-lg overflow-hidden">
              <div className="card-header bg-primary text-white text-center py-4">
                <i className="bi bi-credit-card-fill fs-1 mb-2"></i>
                <h3 className="mb-0">Checkout</h3>
                <p className="mb-0">Complete your purchase</p>
              </div>

              <div className="card-body p-4">
                <div className="mb-4">
                  <h5 className="text-center mb-3">Order Summary</h5>
                  <div className="bg-light p-3 rounded">
                    {cart.map(item => (
                      <div key={item.id} className="d-flex justify-content-between align-items-center mb-2">
                        <span>{item.name} (x{item.quantity})</span>
                        <span className="fw-bold">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                    <hr />
                    <div className="d-flex justify-content-between">
                      <span className="fw-bold">Total</span>
                      <span className="fw-bold text-success">₹{total}</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-bold">
                      <i className="bi bi-person-fill me-2"></i>Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-bold">
                      <i className="bi bi-envelope-fill me-2"></i>Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="email"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success btn-lg w-100 shadow-sm" disabled={loading}>
                    {loading ? 'Processing...' : <><i className="bi bi-check-circle-fill me-2"></i>Submit Order</>}
                  </button>
                </form>

                <div className="text-center mt-3">
                  <Link to="/cart" className="text-decoration-none">
                    <i className="bi bi-arrow-left me-1"></i>Back to Cart
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && receipt && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">
                  <i className="bi bi-receipt me-2"></i>Order Receipt
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={handleCloseModal}></button>
              </div>
              <div className="modal-body p-4">
                <div className="text-center mb-4">
                  <i className="bi bi-check-circle-fill text-success fs-1 mb-3"></i>
                  <h4>Thank you for your order!</h4>
                  <p className="text-muted">Your order has been placed successfully.</p>
                </div>
                <div className="row">
                  <div className="col-12 col-md-6">
                    <h6>Order Details</h6>
                    <p><strong>Order ID:</strong> {receipt.orderId}</p>
                    <p><strong>Name:</strong> {form.name}</p>
                    <p><strong>Email:</strong> {form.email}</p>
                    <p><strong>Timestamp:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
                  </div>
                  <div className="col-12 col-md-6">
                    <h6>Items Purchased</h6>
                    {receipt.items.map(item => (
                      <div key={item.id} className="d-flex justify-content-between mb-2">
                        <span>{item.name} (x{item.qty})</span>
                        <span>₹{item.price * item.qty}</span>
                      </div>
                    ))}
                    <hr />
                    <div className="d-flex justify-content-between fw-bold">
                      <span>Total</span>
                      <span className="text-success">₹{receipt.total}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Close</button>
                <Link to="/" className="btn btn-primary" onClick={handleCloseModal}>Continue Shopping</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;