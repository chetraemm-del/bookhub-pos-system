# BookHub - Point of Sale (POS) System

## Description

BookHub is a full-stack Point of Sale (POS) system designed to manage bookstore operations and simplify daily business activities. The system provides an integrated platform for managing products, customers, suppliers, purchases, sales, and inventory.

It includes a dashboard for monitoring business activities and generating useful insights through sales and stock reports.

This project was developed as an academic learning project by following the instructor's guidance and implementing the concepts learned throughout the course.

## Live Demo

**Live Demo:** [BookHub POS System](https://bookhub-pos-system-p2y5.vercel.app)

### Demo Accounts

Use the following accounts to explore the system:

| Role | Email | Password |
|---|---|---|
| Admin | admin@demo.com | admin123 |
| Cashier | cashier@demo.com | cashier123 |

**Note:** These accounts are provided for demonstration purposes only. Please do not use them for real business operations.

## Features

- **Dashboard** – View business statistics and sales-related information.
- **Customer Management** – Add, view, update, and delete customer information.
- **Supplier Management** – Manage supplier information.
- **Category Management** – Organize products into categories.
- **Product Management** – Manage books and stationery products.
- **Purchase Management** – Record and manage product purchases.
- **Sales Management** – Process and manage customer sales.
- **User Management** – Manage system users and their information.
- **Sales Report** – View sales records and sales-related reports.
- **Stock Report** – Monitor product inventory and stock information.
- **Authentication** – Secure login and logout functionality.

## Technologies Used

**Frontend**
- React.js
- Tailwind CSS
- DaisyUI
- Axios

**Backend**
- Node.js
- Express.js
- JavaScript
- JWT Authentication
- Bcrypt.js

**Database**
- MongoDB
- Mongoose

**Tools & Services**
- Git & GitHub
- VS Code
- Cloudinary
- Vercel
- Render

## Project Structure

```text
BookHub/
├── backend/
│   ├── controllers/
│   ├── database/
│   ├── guards/
│   ├── helpers/
│   ├── models/
│   ├── public/
│   ├── routes/
│   ├── upload/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/chetraemm-del/bookhub-pos-system
cd BookHub
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
NODE_ENV=development

MONGO_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_LIFETIME=1d
COOKIE_EXPIRE=1

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

CLIENT_DOMAIN=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

### 4. Access the Application

Open your browser and visit:

```text
http://localhost:5173
```

## Database & Image Storage

- **MongoDB** is used to store application data, including users, customers, suppliers, products, purchases, and sales.
- **Cloudinary** is used to store and manage product images.

## Deployment

The application uses:
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Image Storage:** Cloudinary

## Acknowledgment

This project was completed as part of an academic learning experience by following the instructor's guidance. It helped strengthen practical knowledge of full-stack web development, REST APIs, database management, authentication, and application deployment.

---

**Developed for learning purposes.**
