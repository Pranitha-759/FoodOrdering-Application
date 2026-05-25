# Foodies - Enterprise Food Ordering Application

Foodies is a secure, scalable, and responsive multi-restaurant Food Ordering Application designed for HCL Hackathon evaluation. It is built using **Spring Boot** on the backend and **React.js** on the frontend, featuring JWT authentication, automated email notifications via JavaMailSender, H2 in-memory database, and an analytics admin dashboard.

---

## 🚀 Key Features

### 👤 Customer Features
- **Secure Authentication:** Register, login (JWT), and profile lookup.
- **Search & Filters:** Real-time restaurant search and food category filters.
- **Cart Management:** Add, update quantities, remove items, and calculate pricing dynamically.
- **Checkout & Orders:** Place Cash on Delivery (COD) orders and cancel eligible orders.
- **Visual Order Tracking:** Step-by-step progress timeline (`PENDING` -> `CONFIRMED` -> `PREPARING` -> `OUT_FOR_DELIVERY` -> `DELIVERED`).

### 🔑 Admin Features
- **Dashboard Analytics:** Visual charts (monthly sales, popular items, active kitchens) using Recharts.
- **Grids & CRUD Control:** 
  - Manage Restaurants (activate/deactivate, edit details).
  - Manage Food Catalog (manage availability, add dishes).
  - Manage Users (block/unblock customer access).
  - Manage Orders (cancel or update lifecycle status).

---

## 🛠️ Technology Stack

### Backend
- **Framework:** Spring Boot (v4.0.6/v3.x compatible)
- **Security:** Spring Security & JWT Authentication
- **Data Layer:** Spring Data JPA & Hibernate
- **Database:** H2 In-Memory Database (with H2 console)
- **Mailing:** JavaMailSender (`spring-boot-starter-mail`)
- **API Documentation:** Swagger UI / OpenAPI v3

### Frontend
- **Framework:** React.js (Vite template)
- **Routing:** React Router v7
- **HTTP Client:** Axios with Interceptors
- **State Management:** Context API
- **Styling:** Tailwind CSS v4 & Lucide Icons
- **Data Charts:** Recharts

---

## 📦 Run Locally

### 1. Spring Boot Backend
1. Navigate to the backend directory:
   ```bash
   cd FoodOrderingapplication
   ```
2. Launch the application:
   ```bash
   .\mvnw.cmd spring-boot:run
   ```
   - **Swagger API Docs:** [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)
   - **H2 DB Console:** [http://localhost:8080/h2-console](http://localhost:8080/h2-console) (JDBC: `jdbc:h2:mem:fooddb`)

### 2. React Frontend
1. Navigate to the frontend directory:
   ```bash
   cd food-ordering-frontend
   ```
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   - **Local Address:** [http://localhost:5173](http://localhost:5173)

---

## 🔑 Demo Login Credentials (Seeded)

- **Customer:** `customer@foodies.com` / `customer123`
- **Admin:** `admin@foodies.com` / `admin123`
