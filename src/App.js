import React, { useContext, useMemo } from 'react'; // 
import { CartContext } from './CartContext'; // Only import once
import ProductsGrid from './ProductsGrid'; // Adjust path if needed
import ProductDetails from "./ProductDetails";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"; // Added Link for navigation
import CartPage from "./CartPage";
import CheckoutPage from "./CheckOutPage"; // NEW: Import CheckoutPage

// Component for the header/navbar that needs cart data
const Header = () => {
    const { cart } = useContext(CartContext);
    
    // Calculate total items for the badge
    const totalItems = useMemo(() => 
       cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0), 
[cart]);

    return (
        <nav className="navbar bg-white shadow-sm px-3 py-2 d-flex justify-content-between align-items-center sticky-top" style={{ minHeight: '70px' }}>
            <div className="d-flex align-items-center gap-2">
                <i className="bi bi-person-circle fs-2 text-dark"></i>
                <span className="badge bg-info text-dark fw-semibold">
                    Welcome!
                </span>
            </div>

            <div className="d-flex gap-3">
                <i className="bi bi-heart fs-2 text-dark"></i>
                
                {/* Cart Button with Count and Navigation */}
                <Link to="/cart" className="btn btn-outline-primary position-relative">
                    🛒 Cart  ({totalItems})
                    {totalItems > 0 && (
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill">
                           
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
};

const App = () => {
    return (
        // CartProvider is correctly located in index.js, so we only need the Router here.
        <Router>
            {/* Header component is rendered outside of Routes so it appears on all pages */}
            <Header />

            <main className="main-content">
                <Routes>
                    {/* Only render ProductsGrid once */}
                    <Route path="/" element={<ProductsGrid />} /> 
                    <Route path="/product/:id" element={<ProductDetails />} />
                    {/* NEW: Route for the Cart Page */}
                    <Route path="/cart" element={<CartPage />} />
                    {/* NEW: Route for the Checkout Page */}
                    <Route path="/checkout" element={<CheckoutPage />} />
                </Routes>
            </main>
        </Router>
    );
};

export default App;