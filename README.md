# Wanderlust — Full-Stack Travel Accommodation Platform

**Wanderlust** is a full-stack travel accommodation and property listing web application built with **Node.js, Express, MongoDB Atlas, EJS, Cloudinary, and Mapbox**. It features a minimalist, responsive interface with full CRUD capabilities, secure session-based authentication, interactive geocoded maps, and a flash-free Light/Dark mode.

🔗 **Live Demo:** <https://wanderlust-v4b0.onrender.com/>

> **Note:** Hosted on Render's free tier. If the app has been inactive, the initial load may take **30–50 seconds** to wake up the server.

## Key Features

* **Full Listing Management (CRUD):** Authenticated users can create, view, edit, and delete property listings with server-side schema validation.
* **Cloud Image Pipeline:** Seamless image uploads and cloud storage powered by **Multer** and **Cloudinary**.
* **Interactive Maps & Geocoding:** Automatic location geocoding and interactive map markers powered by **Mapbox GL JS**, complete with theme-aware popups.
* **Authentication & Authorization:** Secure user signup/login using **Passport.js** with persistent sessions stored in **MongoDB Atlas** (`connect-mongo`), plus owner-only edit/delete guards for listings and reviews.
* **Reviews & Ratings:** Authenticated users can post star ratings and comments on listings, and delete their own reviews.
* **Flash-Free Light / Dark Mode:** Custom CSS variable-based theme engine with `localStorage` persistence and an animated sliding Sun/Moon toggle across desktop and mobile views.
* **Responsive UI & Dynamic Tax Toggle:** Minimalist sharp-border design system featuring a centered search navbar, category filter bar (wrapping on desktop, horizontally scrollable on mobile), split-screen auth pages with password visibility toggles, and a live `+18% GST` price toggle.

## Tech Stack

| Layer | Technologies |
| ----- | ----- |
| **Backend** | Node.js, Express.js |
| **Database & Sessions** | MongoDB Atlas, Mongoose, `connect-mongo` |
| **Frontend** | EJS, EJS-Mate, Bootstrap 5, Custom CSS3 |
| **Authentication** | Passport.js, `passport-local`, `passport-local-mongoose` |
| **Media & Maps** | Cloudinary, Multer, Mapbox GL JS & Geocoding SDK |
| **Deployment** | Render |

## Local Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/Omgoupale23/Wanderlust.git
cd Wanderlust
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory and add the following keys:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_public_access_token
SECRET=your_session_secret_key
```

### 4. Start the development server

```bash
node app.js
```

The application will run locally at `http://localhost:8080/listings`.

## Project Structure

```text
Wanderlust/
├── controllers/     # Route handlers for listings, reviews, and users
├── models/          # Mongoose schemas (Listing, Review, User)
├── public/          # Static assets (custom CSS, rating styles, client JS)
├── routes/          # Express routers
├── utils/           # Error handling utilities (ExpressError, wrapAsync)
├── views/           # EJS templates (layouts, includes, listings, users)
├── app.js           # Express app entry point & middleware configuration
├── cloudConfig.js   # Cloudinary & Multer storage setup
└── schema.js        # Joi validation schemas
```

## Author

**Om Goupale**

[GitHub](https://github.com/Omgoupale23) • [Live App](https://wanderlust-v4b0.onrender.com/)