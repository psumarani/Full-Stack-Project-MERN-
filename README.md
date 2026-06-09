# MERN ECommerce Web Application

A full-stack web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application provides a modern e-commerce experience with user authentication, product browsing, cart management, and backend API integration.

---

## Tech Stack

### Frontend

### Backend

## Features

### User Features

### Backend Features

## Project Structure

```text
project-root/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── index.js
│   ├── package.json
│   ├── masterProducts.json
│   └── ...
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/psumarani/Full-Stack-Project-MERN-.git
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

```text
http://localhost:3000
```

### Backend Setup

npm start # for production

```

http://localhost:8000
```

Environment variables

(Modify according to your configuration.)

## API Examples & Usage

Quick curl examples (replace host/port with your `REACT_APP_API_URL` / `PORT`):

- Create a cart item

```bash
curl -s -X POST http://localhost:8000/addToCart \
	-H "Content-Type: application/json" \
	-d '{"title":"Toy","price":9.99, "category":"kids"}' | jq
```

- List cart items

```bash
curl -s http://localhost:8000/cart-items | jq
```

- Delete cart item

```bash
curl -s -X DELETE "http://localhost:8000/delete-cartItem?title=Toy" | jq
```

- Place an order

```bash
curl -s -X POST http://localhost:8000/place-order \
	-H "Content-Type: application/json" \
	-d '{"orderName":"ord1","qty":2,"price":19.98}' | jq
```

Sample JSON success response

```json
{ "success": true, "data": { "_id": "...", "title": "Toy", "price": 9.99 } }
```

Sample validation error

```json
{ "success": false, "errors": ["\"title\" is required", "\"price\" is required"] }
```

Frontend example (using the provided `frontend/src/api.js` axios client):

```js
import api from './api';

// create cart item
await api.post('/addToCart', { title: 'Toy', price: 9.99 });

// get items
const res = await api.get('/cart-items');
console.log(res.data);
```

Notes

- Use `backend/.env.example` and `frontend/.env.example` as starting points.
- Start backend in dev: `cd backend && npm install && npm run dev`.
- If you see `ECONNREFUSED` from the frontend, ensure `REACT_APP_API_URL` points to the backend and CORS origins are allowed.

---

## Future Improvements

- JWT Authentication
- Admin Dashboard
- Order Management
- Payment Gateway Integration
- Product Search & Filtering
- Wishlist Feature

---

## Author

Prasad Umarani

Computer Science and Design Engineer.

---
