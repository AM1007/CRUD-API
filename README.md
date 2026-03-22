# Product Catalog API

A RESTful CRUD API for managing a product catalog, built with Fastify and TypeScript.

## Tech Stack

- **Runtime:** Node.js 24.x
- **Framework:** Fastify 5.x
- **Language:** TypeScript
- **Testing:** Jest + Supertest

## Prerequisites

- Node.js >= 24.10.0
- npm >= 10.x

## Installation
```bash
git clone https://github.com/AM1007/CRUD-API.git
cd CRUD-API
npm install
```

## Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

| Variable | Description      | Default |
|----------|------------------|---------|
| `PORT`   | Application port | `4000`  |

## Running the Application
```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode (build + run)
npm run start:prod
```

## Running Tests
```bash
npm test
```

## API Endpoints

Base path: `/api/products`

| Method | Endpoint             | Description          | Status codes  |
|--------|----------------------|----------------------|---------------|
| GET    | `/api/products`      | Get all products     | 200           |
| GET    | `/api/products/:id`  | Get product by ID    | 200, 400, 404 |
| POST   | `/api/products`      | Create a new product | 201, 400      |
| PUT    | `/api/products/:id`  | Update a product     | 200, 400, 404 |
| DELETE | `/api/products/:id`  | Delete a product     | 204, 400, 404 |

## Product Schema
```json
{
  "id": "uuid (auto-generated)",
  "name": "string (required)",
  "description": "string (required)",
  "price": "number (required, > 0)",
  "category": "string (required)",
  "inStock": "boolean (required)"
}
```

## Error Handling

- `400` — invalid UUID or missing required fields
- `404` — product not found or route does not exist
- `500` — internal server error
```