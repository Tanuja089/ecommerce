# E-Commerce App

## Setup Instructions
1. Clone the repo: `git clone https://github.com/Tanuja089/ecommerce.git`
2. Backend setup:
   - `cd backend`
   - `npm install`
   - `node server.js` (runs on http://localhost:5000)
3. Frontend setup (in a new terminal):
   - `npm install`
   - `npm start` (runs on http://localhost:3000)

## Features
- Product grid with search, categories, and images.
- Add to cart, view cart, update quantity, remove items.
- Checkout form with receipt modal.
- Backend APIs: GET /api/products, POST /api/cart, DELETE /api/cart/:id, GET /api/cart, POST /api/checkout.
- DB persistence with SQLite (cart data saves across restarts).
- Fake Store API integration for real products.

## Screenshots
- ![Products Page](screenshots/products.png) - Shows product grid.
- ![Cart Page](screenshots/cart.png) - Shows cart with items.
- ![Checkout Page](screenshots/checkout.png) - Shows checkout form and receipt.

## Explanation
- **Frontend**: React app with Bootstrap for UI, routing, and cart context for state management.
- **Backend**: Node.js/Express server with SQLite for cart persistence. APIs handle CRUD operations.
- **Testing**: Use Postman for API testing (see README for URLs). Full flow: Browse products → Add to cart → Checkout → Receipt.
- **Bonus**: DB persistence (mock user/global cart), Fake Store API for dynamic products.
