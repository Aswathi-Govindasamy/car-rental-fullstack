# 🚗 CarRental – MERN Stack Car Rental Platform

CarRental is a full-stack **MERN** application that allows users to rent cars online and owners to list and manage their vehicles.  

It includes:

- User authentication with JWT  
- Role-based access (`user` / `owner`)  
- Car listing & management with image upload (ImageKit)  
- Availability checking and booking  
- Owner dashboard & booking management  
- **Razorpay payment gateway integration (Test Mode)**

---

## ✨ Features

### 👤 User (Customer)

- Register / login with email & password  
- Browse all available cars  
- Filter/search cars by brand, model, category, transmission  
- Search cars based on:
  - Pickup location  
  - Pickup date  
  - Return date  
- View detailed car page:
  - Photos, specs, features  
  - Price per day  
- **Book & pay for a car using Razorpay (Test Mode)**
- View all bookings in **My Bookings** page:
  - Rental period  
  - Pickup location  
  - Total price  
  - Booking status (`pending`, `confirmed`, `cancelled`)  
  - Payment status (e.g. `PAID`)

---

### 🚘 Owner (Car Lister)

- Convert normal user account to **Owner** using “List cars” / “Dashboard”  
- Add new cars with:
  - Brand, model, year  
  - Category (SUV/Sedan/Van, etc.)  
  - Transmission, fuel type  
  - Seating capacity  
  - Location  
  - Description  
  - Car image (uploaded to **ImageKit**)  
- Manage cars:
  - View all listed cars  
  - Toggle availability (Available / Unavailable)  
  - Delete cars  
- Manage bookings:
  - View all bookings for their cars  
  - See user, car, dates & total price  
  - Change booking status (`pending`, `confirmed`, `cancelled`)

---

### 📊 Owner Dashboard

- Total cars listed  
- Total bookings  
- Pending bookings count  
- Confirmed bookings count  
- Recent bookings list  
- Monthly revenue (sum of confirmed bookings)

---

## 🧰 Tech Stack

**Frontend (client)**  
- React + Vite  
- React Router  
- Context API (`AppContext`)  
- TailwindCSS style utility classes (via custom classes in CSS)  
- Motion animations (`motion/react`)  
- Axios for HTTP requests  
- react-hot-toast for notifications

**Backend (server)**  
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT (jsonwebtoken) for auth  
- bcrypt for password hashing  
- Multer for file upload handling  
- ImageKit SDK for image hosting  
- Razorpay Node SDK for payments

---

## 📁 Folder Structure

```bash
CarRental-fullstack/
├── client/                # React frontend
│   ├── src/
│   │   ├── assets/        # Images, icons, static data
│   │   ├── components/    # Reusable components (Hero, Navbar, CarCard, etc.)
│   │   ├── context/
│   │   │   └── AppContext.jsx
│   │   ├── pages/         # Pages (Home, Cars, CarDetails, MyBookings, Owner pages)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
│
└── server/                # Express backend
    ├── configs/
    │   ├── db.js          # MongoDB connection
    │   ├── imageKit.js    # ImageKit configuration
    │   └── razorpay.js    # Razorpay configuration
    ├── controllers/
    │   ├── bookingController.js
    │   ├── ownerController.js
    │   └── userController.js
    ├── middleware/
    │   ├── auth.js        # JWT protection middleware
    │   └── multer.js      # Multer config
    ├── models/
    │   ├── Booking.js
    │   ├── Car.js
    │   └── User.js
    ├── routes/
    │   ├── bookingRoutes.js
    │   ├── ownerRoutes.js
    │   ├── userRoutes.js
    │   └── paymentRoutes.js   # (Razorpay routes)
    ├── server.js          # Express app entry
    └── .env               # Backend environment variables
