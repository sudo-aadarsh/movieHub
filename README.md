# MovieHub - Premium Netflix Clone

MovieHub is a full-stack, modular web application designed for high-fidelity movie streaming and management. It features a cinematic Netflix-style interface, automatic metadata synchronization with TMDB, and a robust multi-server streaming player.

![MovieHub UI](https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=1000)

## 🚀 Key Features

### 🎬 Streaming & Discovery
*   **Netflix-Style UI:** Glassmorphic navigation, high-impact Billboard hero section, and horizontally scrolling movie rows.
*   **Multi-Server Player:** Redundant streaming sources (Vidsrc, Embed.su) with instant server switching to ensure 99% uptime.
*   **Smart Search:** Real-time filtering by title, description, or genre.
*   **Categorization:** Dedicated views for TV Shows, Movies, and New Releases.
*   **Dual-Source Support:** Supports both locally hosted (Native) and external (Embed) content.

### 🛡️ Admin & Control
*   **One-Click Sync:** Automatically pull thousands of trending movies from The Movie Database (TMDB).
*   **Media Management:** Secure dashboard to upload native MP4 files, posters, and manage the existing library.
*   **Role-Based Access:** Protected routes for Admin vs. User roles using JWT.
*   **Cloud Storage:** Integrated with AWS S3 for secure native media hosting.

### 🔔 Experience
*   **Interactive Notifications:** Real-time feedback for new arrivals and trending content.
*   **Responsive Design:** Fully optimized for Desktop, Tablet, and Mobile viewing.
*   **User Profiles:** Customized user states with persistent authentication.

## 🛠️ Tech Stack

### Frontend
*   **React (Vite):** Core framework for a fast, modern SPA.
*   **TypeScript:** Ensuring type safety and maintainable code.
*   **Tailwind CSS (v4):** Cinematic styling and responsive layouts.
*   **Lucide React:** Premium iconography.

### Backend
*   **Node.js & Express:** Scalable API architecture.
*   **MongoDB & Mongoose:** Document-based storage for flexible movie metadata.
*   **JWT (JsonWebToken):** Secure, stateless authentication.
*   **AWS SDK:** For S3-compatible file storage.

## ⚙️ Installation & Setup

### Prerequisites
*   Node.js (v18+)
*   MongoDB (Running locally on `27018` or update `.env`)
*   TMDB API Key (Free from [themoviedb.org](https://www.themoviedb.org/))

### 1. Clone & Install
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `server/` directory:
```env
PORT=5001
MONGO_URI=mongodb://localhost:27018/moviehub
JWT_SECRET=your_secret_key
TMDB_API_KEY=your_tmdb_key

# Optional: For Native Uploads
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET=your_bucket
AWS_REGION=us-east-1
```

### 3. Initialize Data
```bash
cd server
npm run seed  # Creates admin user and initial movie library
```

### 4. Run Development Servers
```bash
# Start Backend (Port 5001)
cd server
npm run dev

# Start Frontend (Port 5173)
cd client
npm run dev
```

## 🔐 Default Credentials
*   **Admin Username:** `admin`
*   **Admin Password:** `admin123`

---
*Created with ❤️ for premium movie enthusiasts.*
