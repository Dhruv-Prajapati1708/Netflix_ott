# 🎬 Netflix Clone — Modern MERN Stack Streaming Application

A full-stack, cinema-grade Netflix clone built using the **MERN** stack (MongoDB, Express.js, React, Node.js), powered by **Tailwind CSS**, **Zustand** state management, and **TMDB (The Movie Database) API**. 

Features an ultra-sleek, luxury dark design with glassmorphic navigation, dynamic video trailer playback, real-time search, and server-side search history tracking.

---

## ✨ Features & Highlights

### 🎨 Modern UI/UX Design System
- **Cinema-Grade Hero Banner**: Dynamic multi-layer gradient vignettes, HD/4K tags, release year pills, and interactive play/info buttons.
- **Glassmorphism Navigation**: Floating sticky header with backdrop blur, dynamic active tab indicators, and responsive mobile menu.
- **Interactive Movie Sliders**: Smooth card hover scaling (`hover:-translate-y-1.5`), image play overlays, rating badges, category title accent lines, and glass scroll buttons.
- **Theater-Style Watch Page**: Embedded YouTube trailer player with multi-trailer navigation controls, movie metadata badges, star ratings, and similar content recommendations.
- **Glass Card Search & History**: Real-time filtering across Movies, TV Shows, and Actors, with server-persisted search history log and single-click item removal.

### ⚡ Core Functionality & Backend
- **🔐 JWT Authentication**: Secure user authentication with `bcryptjs` password hashing and HTTP-only cookies (`jwt-netflix`).
- **🎬 TMDB API Integration**: Direct integration fetching trending content, trailers, category listings, and detailed metadata.
- **💾 Persistent Search History**: User queries (movies, TV shows, actors) automatically logged to MongoDB user profiles.
- **📱 Fully Responsive**: Tailored layouts optimized for mobile, tablet, and desktop viewports.

---

## 🛠 Tech Stack

### **Frontend**
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom Glassmorphism Utilities
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (`useAuthStore`, `useContentStore`)
- **Icons & UI Tools**: [Lucide React](https://lucide.dev/), `react-hot-toast`, `react-player`
- **Typography**: Google Fonts (*Plus Jakarta Sans* & *Outfit*)

### **Backend**
- **Runtime**: [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/)
- **Auth**: [JSON Web Tokens (JWT)](https://jwt.io/) & `cookie-parser`
- **HTTP Client**: [Axios](https://axios-http.com/)

---

## 📁 Repository Structure

```
mern-netflix-clone/
├── backend/                  # Node.js & Express API Server
│   ├── config/               # Environment variables & MongoDB connection
│   ├── controllers/          # Request handlers (Auth, Movie, TV, Search)
│   ├── middleware/           # JWT Protection middleware (protectRoute)
│   ├── models/               # Mongoose User model & search history schema
│   ├── routes/               # Express API endpoints (/api/v1/...)
│   ├── services/             # TMDB API integration service
│   └── server.js             # Backend entry point
├── frontend/                 # Vite React Application
│   ├── public/               # Static assets & images
│   ├── src/
│   │   ├── components/       # Navbar, Footer, MovieSlider, Skeletons
│   │   ├── hooks/            # Custom data fetching hooks
│   │   ├── pages/            # App screens (Home, Watch, Search, History, Auth)
│   │   ├── store/            # Zustand global state stores
│   │   └── App.jsx           # Main routing & app entry
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   └── vite.config.js        # Vite dev server & proxy settings
├── package.json              # Root package configuration & build scripts
└── .env                      # Environment variables configuration
```

---

## 🔑 Environment Variables Setup

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
TMDB_API_KEY=your_tmdb_api_key
```

> **Note**: Obtain a free API key from [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api).

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/mern-netflix-clone.git
cd mern-netflix-clone
```

### 2. Install dependencies
```bash
# Install root & backend dependencies
npm install

# Install frontend dependencies
npm install --prefix frontend
```

### 3. Run in Development Mode
```bash
npm run dev
```
The server will start at `http://localhost:5000` and Vite dev server at `http://localhost:5173`.

### 4. Build & Start for Production
```bash
# Build the frontend and prepare static assets
npm run build

# Start production Node.js server
npm start
```

---

## 🌐 API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/v1/auth/signup` | Register a new user | ❌ |
| `POST` | `/api/v1/auth/login` | Log in existing user | ❌ |
| `POST` | `/api/v1/auth/logout` | Clear auth cookie | ❌ |
| `GET` | `/api/v1/auth/authCheck` | Verify user authentication session | ❌ |
| `GET` | `/api/v1/movie/trending` | Fetch trending movies | ✅ |
| `GET` | `/api/v1/movie/:id/trailers` | Fetch movie video trailers | ✅ |
| `GET` | `/api/v1/movie/:id/details` | Fetch detailed movie info | ✅ |
| `GET` | `/api/v1/movie/:category` | Fetch movies by category | ✅ |
| `GET` | `/api/v1/tv/trending` | Fetch trending TV shows | ✅ |
| `GET` | `/api/v1/search/movie/:query` | Search movies & append to history | ✅ |
| `GET` | `/api/v1/search/tv/:query` | Search TV shows & append to history | ✅ |
| `GET` | `/api/v1/search/person/:query`| Search actors/people & append to history | ✅ |
| `GET` | `/api/v1/search/history` | Get user search history log | ✅ |
| `DELETE` | `/api/v1/search/history/:id` | Remove item from search history | ✅ |

---

## 📜 License

Distributed under the ISC License. See `LICENSE` for more information.
