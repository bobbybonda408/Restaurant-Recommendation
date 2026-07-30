# DineFinder — Restaurant Recommendation App

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application that helps users discover nearby restaurants by searching with a city name, area, ZIP code, or address.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Features

- **Location-based search** — Enter a city, neighborhood, ZIP code, or address
- **Restaurant cards** with name, rating, address, image, cuisine, distance, and price range
- **View Details** page with full restaurant information
- **Filters** — cuisine type, minimum rating, and price range
- **Responsive UI** — mobile-first design with Tailwind CSS
- **Smooth animations** — powered by Framer Motion
- **Distance calculation** — restaurants sorted by proximity to search location

## Tech Stack

### Frontend
- React.js with Vite
- React Router
- Axios
- Tailwind CSS
- React Icons
- Framer Motion

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- dotenv & cors

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

## Getting Started

### 1. Clone and install dependencies

```bash
cd restaurant-recommendation-app
npm run install:all
```

### 2. Configure environment

Copy the backend environment file:

```bash
cp backend/.env.example backend/.env
```

Update `MONGODB_URI` in `backend/.env` if needed:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/restaurant-recommendation
NODE_ENV=development
```

### 3. Seed the database

Make sure MongoDB is running, then:

```bash
npm run seed
```

### 4. Start the servers

**Terminal 1 — Backend:**
```bash
npm run dev:backend
```

**Terminal 2 — Frontend:**
```bash
npm run dev:frontend
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/restaurants` | Get all restaurants |
| GET | `/api/restaurants/search?location=...` | Search by location |
| GET | `/api/restaurants/:id` | Get restaurant details |
| GET | `/api/restaurants/cuisines` | Get all cuisine types |

### Search query parameters

- `location` (required) — city, area, ZIP, or address
- `cuisine` — filter by cuisine type
- `minRating` — minimum rating (e.g., 4.0)
- `priceRange` — `$`, `$$`, `$$$`, or `$$$$`

## Project Structure

```
restaurant-recommendation-app/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Route handlers
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── seed/            # Database seed data
│   ├── utils/           # Distance calculations
│   └── server.js        # Express entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Route pages
│       └── services/    # API client
└── package.json         # Root scripts
```

## Try These Searches

- `Vishakapatnam`
- `Gajuwaka`
- `10001`
- `Vijayanagaram`
- `Hyderabad`
- `Hyderabad`
- `Hyderabad`

## License

MIT
