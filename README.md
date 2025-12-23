======================================== Pharmacy Management System ==============================================

A complete backend system designed to manage pharmacy operations efficiently. This system handles products, sales, and users with role-based access control, ensuring secure and organized management of pharmacy resources.
# Project Overview
The Pharmacy Management System is a backend application built using Node.js, Express.js, and MongoDB.  
It enables pharmacies to:
- Manage products including adding, updating, deleting, and tracking stock levels.
- Record sales and track total sales efficiently.
- Manage users with different roles: Admin and Pharmacist.
- Ensure secure authentication and authorization.
- Handle errors and async requests seamlessly.

This system is designed to be scalable and secure, making it suitable for small to medium-sized pharmacies.
---
# Features
- User Management
  - Role-based access: Admin and Pharmacist.
  - User registration and login.
  - Profile management.

- Product Management
  - Add, update, delete, and list products.
  - Track quantity and minimum stock levels.
  - Expiry date management.
  - Active/inactive product status.

- Sales Management
  - Record sales with product details.
  - Track total price per sale.
  - Associate sales with the pharmacist who processed them.
- Security & Reliability
  - Authentication and authorization middleware (`isAuth`, `isAdmin`).
  - Centralized error handling.
  - Async request handling with `asyncHandler`.
---
# Tech Stack
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT (JSON Web Tokens)
- Password Hashing: bcrypt
- Utilities: asyncHandler, custom error handling
---
# Made By
💻 This Pharmacy Management System project was fully developed and implemented by Mohamed Rabee.
