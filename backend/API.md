# Backend API Reference

Base URL: `http://localhost:8000`

## Misc

- GET `/` — Welcome message
  - Response: `{ success: true, message: 'Welcome to Node Express.js' }`

- GET `/enquiry?name=...&age=...` — Echo query
  - Response: `{ success: true, query: { name, age } }

- GET `/login` — Not implemented (501)

## Cart

- POST `/addToCart`
  - Body: `{ title: string, price: number, category?, description?, image?, qty? }`
  - Success: `201` with saved item
  - Validation: `title` and `price` required

- GET `/cart-items`
  - Returns list of cart items

- DELETE `/delete-cartItem?title=...`
  - Deletes item with `title` query param

## Menu

- POST `/add-menu`
  - Body: `{ itemName: string, price?, stock? }`
  - Success: `201` created

- PUT `/update-menu`
  - Body: `{ itemName: string, price?, stock? }`

- DELETE `/delete-menu`
  - Body: `{ itemName: string }`

## Orders

- POST `/place-order`
  - Body: `{ orderName: string, qty: number, price: number, location?, contactNo? }`

- GET `/my-orders`
  - Returns all orders

- PUT `/update-orders`
  - Body: `{ orderName: string, ...fieldsToUpdate }

- DELETE `/delete-order?orderName=...`

## Products

- GET `/getAllProducts` — returns master product list

## Notes

- All endpoints return JSON: `{ success: boolean, data? , message?, errors? }`.
- Validation errors return status `400` with `errors` array.
- Server errors return status `500` with a generic message in production.

## Example curl

Create cart item:

```bash
curl -X POST http://localhost:8000/addToCart \
  -H "Content-Type: application/json" \
  -d '{"title":"Toy","price":9.99}'
```

Get cart items:

```bash
curl http://localhost:8000/cart-items
```
