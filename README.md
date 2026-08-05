# 🏡 Nestora — Vacation Rental Platform

Nestora is a full-stack vacation rental marketplace where users can list properties for stay and browse listings by category, location, and price — inspired by Airbnb's core booking-marketplace experience.

Live Demo: _add your deployed link here_

---

## ✨ Features

- **Authentication & Sessions** — secure signup/login with Passport.js (local strategy), sessions persisted in MongoDB via `connect-mongo`
- **Listings (CRUD)** — create, view, edit, and delete property listings with owner-based access control
- **Image Uploads** — property images uploaded and served via Cloudinary (`multer-storage-cloudinary`)
- **Reviews & Ratings** — users can leave a rating (1–5) and comment on any listing
- **Server-side Validation** — request payloads validated with Joi before hitting the database
- **Flash Messages** — success/error feedback via `connect-flash`
- **Map Integration** — listing location rendered with Mapbox
- **Category Filters** — browse listings by type (Trending, Mountains, Cities, Rooms, Castles, Arctic, Camping, Farms, Lakefront)
- **Custom Error Handling** — centralized error middleware with a dedicated error page
- **Seed Script** — `init/` populates the database with sample listings for local development

---

## 🛠️ Tech Stack

| Layer            | Technology                                    |
|-------------------|------------------------------------------------|
| Runtime            | Node.js                                        |
| Server Framework   | Express.js 5                                   |
| Templating         | EJS + EJS-Mate (layouts)                       |
| Database           | MongoDB (Atlas — cloud) via Mongoose           |
| Auth                | Passport.js, Passport-Local-Mongoose          |
| Session Store       | express-session + connect-mongo               |
| File Storage        | Cloudinary + Multer                           |
| Validation           | Joi                                          |
| Maps                | Mapbox SDK                                     |
| Styling             | Bootstrap 5, custom CSS                        |

---

## 📁 Project Structure

```
Nestora_Vacation_Rental_Platform/
├── controllers/        # Route handler logic (listings, reviews, users)
├── init/                # DB seed script + sample data
├── middleware.js        # Auth guards, owner checks, Joi validation middleware
├── models/               # Mongoose schemas (Listing, Review, User)
├── public/                # Static assets (CSS, client-side JS)
├── routes/                 # Express routers (listing, review, user)
├── utils/                   # ExpressError class, async wrapper
├── views/                    # EJS templates (listings, users, includes, layouts)
├── cloudConfig.js             # Cloudinary configuration
├── schema.js                   # Joi validation schemas
└── app.js                       # App entry point
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/sonichanchal702/Nestora_Vacation_Rental_Platform.git
cd Nestora_Vacation_Rental_Platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the project root:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

> `.env` is gitignored — never commit real credentials.

### 4. (Optional) Seed the database with sample listings
```bash
node init/index.js
```

### 5. Run the app
```bash
npm start        # production
npm run dev       # development (auto-restart via nodemon)
```

App runs at **http://localhost:8080**

---

## 🔐 Environment Variables Reference

| Variable            | Purpose                                       |
|----------------------|------------------------------------------------|
| `ATLASDB_URL`         | MongoDB Atlas connection string               |
| `SECRET`               | Signs/encrypts session cookies                |
| `CLOUD_NAME`             | Cloudinary account identifier               |
| `CLOUD_API_KEY`           | Cloudinary API key                        |
| `CLOUD_API_SECRET`         | Cloudinary API secret                    |
| `MAP_TOKEN`                  | Mapbox access token                    |

---

## 🚀 Deployment

The app reads `PORT` from the environment (defaults to `8080`), so it's ready to deploy on platforms like Render or Railway — set the same environment variables listed above in the host's dashboard (`.env` files are not deployed).

---

## 📌 Roadmap

- [ ] Booking/reservation system (date-range availability, "My Bookings")
- [ ] Payment integration
- [ ] Host vs guest role separation
- [ ] Search & advanced filtering

---

## 👤 Author

**Chanchal Soni**
---

## 📄 License

ISC
