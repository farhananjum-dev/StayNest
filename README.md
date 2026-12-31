# 🏡 StayNest — Full-Stack Vacation Rental & Listing Platform

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![Mapbox](https://img.shields.io/badge/Mapbox-000000?style=for-the-badge&logo=mapbox&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

**StayNest** is a production-ready, full-stack vacation rental web application built using the **MVC (Model-View-Controller)** architecture. It enables users to discover, list, review, wishlist, and book unique stays around the world, complete with interactive Mapbox maps, cloud image uploads via Cloudinary, persistent session management on MongoDB Atlas, and responsive mobile-first UI design.

---

## 🌐 Live Demo

- **Live URL:** [https://staynest-qff4.onrender.com](https://staynest-qff4.onrender.com)
- **GitHub Repository:** [https://github.com/farhananjum-dev/StayNest](https://github.com/farhananjum-dev/StayNest)

---

## ✨ Key Features

- **🔐 Authentication & Authorization:** Secure user signup, login, and logout using **Passport.js** (`passport-local` & `passport-local-mongoose`) with salted password hashing and owner-based access control.
- **☁️ Cloud Session Persistence:** User sessions are stored directly in **MongoDB Atlas** using `connect-mongo`, ensuring users stay logged in across server restarts and cloud deployments.
- **🏘️ Full CRUD for Listings:** Create, view, edit, and delete property listings with real-time server-side validation via **Joi**.
- **📸 Cloud Image Uploads:** Seamless image uploading and hosting powered by **Multer** and **Cloudinary**.
- **🗺️ Interactive Maps & Geocoding:** Integrated **Mapbox GL JS** to convert listing locations into geographic coordinates and display interactive maps on listing pages.
- **⭐ Reviews & Ratings System:** Authenticated users can post and delete reviews with star ratings linked to individual listings.
- **❤️ Wishlists, Trips & Messaging:** Dedicated user dashboards for saved wishlists, booked trips, profile management, and direct host-guest messaging.
- **📱 Responsive Modern UI:** Custom navbar, search & filtering, listing galleries, and mobile-friendly layouts.
- **⚡ Robust Error Handling:** Custom `ExpressError` class, `wrapAsync` utility, flash messages (`connect-flash`), and a dedicated error view.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (`style.css`, `responsive.css`), JavaScript, EJS (`ejs-mate`) |
| **Backend** | Node.js, Express.js (MVC Architecture) |
| **Database** | MongoDB Atlas, Mongoose |
| **Auth & Sessions** | Passport.js, `express-session`, `connect-mongo`, `connect-flash` |
| **Cloud & APIs** | Cloudinary (Image Storage), Mapbox (Maps & Geocoding), Multer |
| **Validation** | Joi |
| **Deployment** | GitHub, Render |

---

## 📂 Project Structure

```text
MAJORPROJECT/
├── controllers/          # Business logic (MVC Controllers)
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── init/                 # Database seeding & geocoding scripts
│   ├── data.js
│   ├── geocodeListings.js
│   ├── index.js
│   └── seedReviews.js
├── models/               # Mongoose schemas & models
│   ├── booking.js
│   ├── listing.js
│   ├── message.js
│   ├── review.js
│   └── user.js
├── public/               # Static assets
│   ├── css/
│   │   ├── responsive.css
│   │   └── style.css
│   ├── js/
│   │   ├── map.js
│   │   ├── script.js
│   │   └── search.js
│   └── favicon.png
├── routes/               # Express route definitions
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── utils/                # Error handling helpers
│   ├── ExpressError.js
│   └── wrapAsync.js
├── views/                # EJS templates
│   ├── includes/         # Reusable partials (navbar, footer, flash)
│   ├── layouts/          # Master layout (boilerplate.ejs)
│   ├── listings/         # Listing views (index, show, new, edit)
│   ├── users/            # User views (login, signup, profile, trips, wishlists, messages)
│   └── error.ejs
├── .env                  # Environment variables (excluded via .gitignore)
├── app.js                # Main server entry point
├── cloudConfig.js        # Cloudinary & Multer configuration
├── middleware.js         # Custom auth & validation middlewares
├── package.json
├── README.md
└── schema.js             # Joi validation schemas
```

---

## 👨‍💻 Author

**Md Farhan Anjum** (`FRN`)  
*Learn. Build. Solve. Repeat.*

[![Portfolio](https://img.shields.io/badge/Portfolio-0F172A?style=for-the-badge&logo=vercel&logoColor=white)](https://farhananjum-dev.netlify.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/md-farhan-anjum-32b99a363)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/farhananjum-dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/MdFarhanAnjum07)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iamfrn07)
