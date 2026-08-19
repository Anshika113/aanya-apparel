# AANYA — Where Tradition Meets Trend

A premium Indian ethnic fashion e-commerce website built with React.js and FastAPI.

![AANYA Banner](https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?w=1200&h=400&fit=crop&q=80)

## About

AANYA is a modern, fully responsive e-commerce platform designed for the Indian apparel market. It showcases handcrafted ethnic wear including Sarees, Lehengas, Kurta Sets, Salwar Suits, Western Fusion, and Accessories — with immersive 3D product cards, smooth animations, and a premium shopping experience.

## Features

- **6 Curated Categories** — Sarees, Kurta Sets, Lehengas, Salwar Suits, Western Fusion, Accessories
- **20+ Products** — With detailed descriptions, pricing in INR, size/color options, and fabric info
- **3D Product Cards** — Interactive tilt effect on hover using CSS perspective transforms
- **Advanced Filtering** — Filter by category, price range, occasion; sort by price, rating, discount
- **Shopping Cart** — Add to cart, update quantity, remove items with slide-in sidebar
- **Search** — Real-time product search across name, description, category, and fabric
- **Scroll Animations** — Reveal-on-scroll effects using IntersectionObserver
- **Responsive Design** — Optimized for Desktop, Tablet, and Mobile (breakpoints: 1024px, 768px, 480px)
- **Testimonials** — Horizontal scrolling customer reviews
- **Newsletter** — Email subscription with animated gradient border
- **Back to Top** — Smooth scroll-to-top button
- **Indian Payment Methods** — VISA, Mastercard, UPI, COD, EMI icons

## Tech Stack

### Frontend
- **React 18** with Vite
- **React Router DOM v6** — Client-side routing
- **CSS3** — Custom properties, animations, glassmorphism, 3D transforms
- **Google Fonts** — Playfair Display + Poppins

### Backend
- **FastAPI** (Python) — RESTful API
- **Uvicorn** — ASGI server
- **No Database** — All product data served from in-memory Python data structures

## Project Structure

```
aanya-apparel/
├── backend/
│   ├── main.py              # FastAPI server with all API endpoints & product data
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── public/
│   │   └── favicon.svg      # AANYA favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Fixed navbar with search & mobile drawer
│   │   │   ├── Hero.jsx          # Animated hero with particles & gradient
│   │   │   ├── ProductCard.jsx   # 3D tilt product card with badges
│   │   │   ├── CartSidebar.jsx   # Slide-in shopping cart
│   │   │   ├── CartNotification.jsx
│   │   │   ├── Footer.jsx        # 4-column footer with payment methods
│   │   │   ├── ScrollToTop.jsx
│   │   │   └── BackToTop.jsx
│   │   ├── context/
│   │   │   └── CartContext.jsx   # Cart state management
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Landing page with all sections
│   │   │   ├── Shop.jsx          # Shop page with filters & sorting
│   │   │   └── ProductDetail.jsx # Product detail with image zoom
│   │   ├── App.jsx
│   │   ├── App.css               # All styles (~900+ lines)
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | All products (supports `?category`, `?search`, `?sort`, `?min_price`, `?max_price`, `?tag`) |
| GET | `/api/products/{id}` | Single product with related products |
| GET | `/api/categories` | All categories |
| GET | `/api/featured` | Featured/trending products |
| GET | `/api/new-arrivals` | Newly added products |
| GET | `/api/testimonials` | Customer testimonials |

## Getting Started

### Prerequisites
- **Node.js** (v16+)
- **Python** (v3.8+)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anshika113/aanya-apparel.git
   cd aanya-apparel
   ```

2. **Setup Backend**
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## Screenshots

| Home Page | Shop Page | Product Detail |
|-----------|-----------|----------------|
| Hero with animated gradient | Category filters & sorting | Image zoom & size selector |
| 3D category cards | Product grid with badges | Related products |
| Trending products | Mobile responsive | Add to cart |

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Rose | `#8B2252` | Primary brand color |
| Gold | `#C9A96E` | Accents & highlights |
| Cream | `#FAF8F5` | Background |
| Dark | `#1A1A2E` | Text & footer |

## Design & Developed by

**[Anshika](tel:8604438328)** — Full Stack Developer & UI/UX Designer

---

*AANYA — Celebrating the art of Indian handcraft, one outfit at a time.*
