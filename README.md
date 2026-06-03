# Tally's Barbershop Management System

A complete, full-stack barbershop management solution with appointment scheduling, employee commission tracking, inventory management, and loyalty program features.

## 🎯 Features

### Core Features
- **Appointment Management**: Book, confirm, and manage appointments with automated slot checking
- **Employee Management**: Track employees, their performance, ratings, and commissions
- **Service Management**: Define services with pricing and commission percentages
- **Commission Tracking**: Automated commission calculation based on service prices and percentages
- **Loyalty Program**: Point-based rewards system (1 point per 100 KES)
- **Inventory Management**: Track supplies with low-stock alerts
- **Financial Reports**: Revenue, expense, and profit analytics
- **Multi-Role Access**: Customer, Employee, Manager, and Admin roles

### User Portals
- **Customer Portal**: Book appointments, view loyalty points, manage profile
- **Employee Portal**: View schedule, track commissions, manage profile
- **Manager Portal**: Complete business dashboard with analytics and reporting

## 📋 Prerequisites

- Node.js 18+ and npm
- MySQL 8.0+
- Git

## 🚀 Installation

### 1. Clone the Repository

    git clone https://github.com/yourusername/tallys-barbershop.git
    cd tallys-barbershop

### 2. Install Dependencies

    npm install
    npm install --workspaces

### 3. Database Setup

Create a MySQL database:

    CREATE DATABASE tallys_barbershop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

### 4. Environment Configuration

**Root .env file** (copy from .env.example):

    NODE_ENV=development
    PORT=5000
    FRONTEND_URL=http://localhost:5173
    BACKEND_URL=http://localhost:5000

**Backend .env file** (backend/.env):

    NODE_ENV=development
    PORT=5000
    
    # Database
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=your_password
    DB_NAME=tallys_barbershop
    
    # JWT
    JWT_SECRET=your_secure_jwt_secret_key_here_min_32_chars
    JWT_EXPIRE=7d
    
    # Cloudinary (for image uploads)
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    
    # Email
    EMAIL_HOST=smtp.gmail.com
    EMAIL_PORT=587
    EMAIL_USER=your_email@gmail.com
    EMAIL_PASSWORD=your_app_password
    
    # URLs
    FRONTEND_URL=http://localhost:5173
    BACKEND_URL=http://localhost:5000

**Frontend .env file** (frontend/.env):

    VITE_API_URL=http://localhost:5000/api
    VITE_APP_NAME=Tally's Barbershop
    VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
    VITE_CLOUDINARY_UPLOAD_PRESET=your_preset

### 5. Database Migration

From the backend directory:

    cd backend
    npm run migrate

### 6. Seed Initial Data (Optional)

    npm run seed

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**

    cd backend
    npm run dev

Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**

    cd frontend
    npm run dev

Frontend will run on `http://localhost:5173`

### Production Mode

**Backend:**

    cd backend
    npm start

**Frontend:**

    cd frontend
    npm run build
    npm run preview

## 📝 Default Test Accounts

### Customer Account
- Email: `customer@example.com`
- Password: `password123`
- Access: `/customer/dashboard`

### Employee Account
- Email: `employee@example.com`
- Password: `password123`
- Access: `/employee/dashboard`

### Manager Account
- Email: `manager@example.com`
- Password: `password123`
- Access: `/manager/dashboard`

## 🔧 Project Structure

### Frontend (`/frontend`)
