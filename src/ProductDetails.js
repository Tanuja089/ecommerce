import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios"; // Removed actual axios call for environment stability
import { CartContext } from "./CartContext"; // Corrected path to point to CartContext

// Mock data to simulate fetching a single product
const MOCK_PRODUCTS_DATA = [
  { id: 1, name: 'Shoes', price: 50, image: '/images/Sandals.jpeg', description: 'Comfortable and trendy footwear.' },
  { id: 2, name: 'Top', price: 30, image: '/images/Top.jpeg', description: 'Stylish top for casual wear.' },
  { id: 3, name: 'Ring', price: 20, image: '/images/Ring.jpeg', description: 'Elegant fashion ring.' },
  { id: 4, name: 'Dress', price: 80, image: '/images/KurtaSet.jpeg', description: 'Beautiful flowing dress.' },
  { id: 5, name: 'Sandals', price: 40, image: '/images/Sandals.jpeg', description: 'Comfortable sandals.' },
  { id: 6, name: 'Jewelry', price: 60, image: '/images/Ring.jpeg', description: 'High-quality jewelry.' },
  { id: 7, name: 'Accessories', price: 25, image: 'https://placehold.co/250x250/f8f9fa/343a40?text=Accessories', description: 'Various accessories.' },
  { id: 8, name: 'Clothes', price: 70, image: '/images/KurtaSet.jpeg', description: 'Stylish clothing.' },
];

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        // Mock API call to find the product by ID
        const foundProduct = MOCK_PRODUCTS_DATA.find(p => p.id === id);
        
        if (foundProduct) {
            setProduct(foundProduct);
        } else {
            console.error(`Product with ID ${id} not found.`);
        } }, [id]);

    if (!product) return <h3 className="text-center mt-5">Loading...</h3>;

    return (
        <div className="container mt-5">
            <Link to="/" className="btn btn-outline-secondary mb-4">
                &lt; Back to Products
            </Link>
            <div className="row shadow-lg p-4 rounded-lg bg-white">
                <div className="col-md-6">
                    <img 
                        src={`http://localhost:5000${product.image}`} 
                        alt={product.name} 
                        className="img-fluid rounded"
                        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x400/dee2e6/343a40?text=No+Image"; }}
                        />
                </div>
                <div className="col-md-6 d-flex flex-column justify-content-center">
                    <h1 className="fw-bold mb-3">{product.name}</h1>
                    <p className="text-muted lead">{product.description}</p>
                    <hr />
                    <h2 className="text-success fw-bolder my-3">₹{product.price}</h2>
                    
                    <button
                        className="btn btn-lg btn-success mt-3 shadow-sm"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart 🛒
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

