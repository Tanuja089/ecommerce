import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";

const ProductsGrid = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart, cart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        setProducts(response.data);
        setFilteredProducts(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load products.');
        setLoading(false);
      }
    };
    fetchProducts();

    //cleanup for nav
    const navItems = document.querySelectorAll(".bottom-nav .nav-item");
    navItems.forEach(item => {
        item.classList.remove("active");
    });
    const homeItem = document.querySelector(".bottom-nav .nav-item:first-child");
    if (homeItem) homeItem.classList.add("active");
  }, []);

  useEffect(() => {
    setFilteredProducts(
      products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, products]);

  const totalItems = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);


  const categories = [
  { id: 1, name: 'Shoes', price: 50, image: '/images/Sandals.jpeg' },
  { id: 2, name: 'Top', price: 30, image: '/images/Top.jpeg' },
  { id: 3, name: 'Ring', price: 20, image: '/images/Ring.jpeg' },
  { id: 4, name: 'Dress', price: 80, image: '/images/KurtaSet.jpeg' },
  { id: 5, name: 'Sandals', price: 40, image: '/images/Sandals.jpeg' },
  { id: 6, name: 'Jewelry', price: 60, image: '/images/Ring.jpeg' },
  { id: 7, name: 'Accessories', price: 25, image: 'https://placehold.co/250x250/f8f9fa/343a40?text=Accessories' },
  { id: 8, name: 'Clothes', price: 70, image: '/images/KurtaSet.jpeg' },
];

  if (loading) return <div className="text-center mt-5">Loading products...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;

  return (
    <div className="product-page bg-light">
      {/* Search Bar */}
      <div className="container-fluid py-3 d-flex justify-content-center">
        <div className="input-group shadow rounded-pill w-75 w-md-50">
          <input
            type="text"
            className="form-control rounded-start-pill border-0"
            placeholder="Search by Keyword or Product ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ height: "50px", fontSize: "1.1rem" }}
          />
          <button className="btn btn-light rounded-end-pill">
            <i className="bi bi-search text-dark"></i>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="container-fluid py-2 overflow-auto category-scroll">
        <div className="d-flex gap-3 flex-nowrap">
          {categories.map((cat) => (
            <span
              key={cat.name}
              className="badge bg-light text-dark shadow-sm border"
              style={{
                fontSize: "1rem",
                padding: "10px 20px",
                borderRadius: "25px",
                minWidth: "100px",
                flex: "0 0 auto",
              }}
            >
              {cat.name}
            </span>
          ))}
        </div>
      </div>

      <div className="main-content">
        {/* Discount / Price Drop Corner */}
        <div className="container-fluid py-3">
          <h5 className="fw-bold text-center mb-3">PRICE DROP CORNER</h5>
          <div className="row g-3">
            {["₹190", "₹390", "₹590", "Buy 1 Get 1"].map((price, idx) => (
              <div className="col-6 col-md-3" key={idx}>
                <div className="discount-card shadow-sm rounded text-center text-white py-4">
                  <h4 className="fw-bold">{price}</h4>
                  <p>Shop Now &gt;</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="container-fluid py-3">
          <h5 className="fw-bold mb-3 text-center">Featured Products</h5>
          <div className="row g-3">
            {filteredProducts.map((product) => (
              <div
                className="col-6 col-md-4 col-lg-3 d-flex"
                key={product.id}
              >
                <div className="card flex-fill shadow-sm border-0">
                
                  <img
                      src={`http://localhost:5000${product.image}` || "https://placehold.co/250x250/dee2e6/343a40?text=No+Image"}
                      alt={product.name}
                      className="card-img-top"
                      style={{ height: "250px", objectFit: "cover" }}
                      onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/250x250/dee2e6/343a40?text=No+Image"; }}
                    />

                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-truncate">{product.name}</h6>
                    <p className="mb-1 fw-semibold text-success">₹{product.price}</p>
                    
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <button
                        className="btn btn-sm btn-primary rounded-pill px-3"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                      
                      <Link to={`/product/${product.id}`} className="btn btn-sm btn-outline-info rounded-pill px-3">
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Fixed Navbar */}
      <nav className="bottom-nav">
        <Link to="/" className="nav-item active">
          <i className="bi bi-house-door-fill"></i>
          <span>Home</span>
        </Link>
        <a href="#" className="nav-item">
          <i className="bi bi-list"></i>
          <span>Menu</span>
        </a>
        <a href="#" className="nav-item">
          <i className="bi bi-bag-fill"></i>
          <span>My Orders</span>
        </a>
      </nav>

      {/* Small CSS for polish */}
      <style>{`
        .bg-pink {
          background: #ffccf9;
        }
        .category-scroll::-webkit-scrollbar {
          display: none;
        }
        .discount-card {
          background: linear-gradient(135deg, #ff85a1, #ffb347);
          transition: 0.3s;
        }
        .discount-card:hover {
          transform: scale(1.05);
        }
        .main-content {
          padding-bottom: 80px;
        }
        /* Bottom Fixed Navbar */
        .bottom-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          background-color: #fff;
          border-top: 1px solid #ddd;
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 8px 0;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
          z-index: 1000;
        }

        .bottom-nav .nav-item {
          text-align: center;
          color: #555;
          text-decoration: none;
          flex-grow: 1;
          transition: color 0.3s;
        }

        .bottom-nav .nav-item i {
          font-size: 22px;
          display: block;
        }

        .bottom-nav .nav-item span {
          font-size: 12px;
        }

        .bottom-nav .nav-item.active,
        .bottom-nav .nav-item:hover {
          color: #e60073;
        }
      `}</style>
    </div>
  );
};

export default ProductsGrid;