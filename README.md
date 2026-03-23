# Noooode API

A RESTful API built with Node.js, Express, and MongoDB.

## Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- Slugify
- Dotenv

## Project Structure

```
├── controllers/
│   └── brandController.js
├── models/
│   └── Brand.js
├── routes/
│   └── brandRoutes.js
├── views/
│   └── index.html
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

```bash
cp .env.example .env
```

Then open `.env` and fill in your values:

```
PORT=4000
MONGO_URI=your_mongodb_connection_string
```

### 4. Run the server

```bash
npm start
```

Server will be running at `http://localhost:4000`

## API Endpoints

### Brands

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/brands` | Create a new brand |
| GET | `/api/brands` | Get all brands |
| GET | `/api/brands/:idOrSlug` | Get a brand by ID or slug |
| PUT | `/api/brands/:id` | Update a brand |
| DELETE | `/api/brands/:id` | Delete a brand |

### Query Parameters (GET /api/brands)

| Param | Type | Description |
|-------|------|-------------|
| `page` | Number | Page number (default: 1) |
| `limit` | Number | Results per page (default: 10) |
| `sortBy` | String | Field to sort by (default: createdAt) |
| `search` | String | Search by brand name |

## Brand Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | Yes | Brand name (3–32 chars, unique) |
| slug | String | No | Auto-generated from name |
| image | String | No | URL to brand image |
| createdAt | Date | Auto | Timestamp of creation |
| updatedAt | Date | Auto | Timestamp of last update |
