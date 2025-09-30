# TaskFlow - Scalable Web App with Authentication & Dashboard

A modern, production-ready fullstack web application built with React, Node.js, and Express featuring JWT authentication, task management, and a responsive dashboard.

## 🚀 Features

### Frontend
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for responsive, modern UI design
- **React Router** for client-side routing with protected routes
- **Context API** for state management
- **Form validation** on both client and server side
- **Responsive design** optimized for mobile, tablet, and desktop
- **Modern UI components** with hover states and smooth transitions

### Backend
- **Node.js & Express** lightweight, scalable backend
- **JWT-based authentication** with secure token handling
- **Password hashing** using bcryptjs (12 salt rounds)
- **Input validation** with express-validator
- **Security middleware** (Helmet, CORS, Rate Limiting)
- **RESTful API** architecture with proper error handling
- **File-based database** (easily replaceable with MongoDB/PostgreSQL)

### Security Features
- **Password hashing** with bcryptjs
- **JWT token authentication** with 24-hour expiration
- **Protected API routes** with authentication middleware
- **Input validation** and sanitization
- **CORS configuration** for secure cross-origin requests
- **Rate limiting** to prevent abuse
- **Helmet.js** for security headers

## 📁 Project Structure

```
├── server/                 # Backend code
│   ├── routes/            # API routes
│   │   ├── auth.js        # Authentication endpoints
│   │   ├── tasks.js       # Task CRUD operations
│   │   └── users.js       # User profile management
│   ├── middleware/        # Custom middleware
│   │   └── auth.js        # JWT authentication middleware
│   ├── utils/             # Utility functions
│   │   └── database.js    # Database operations
│   └── index.js           # Server entry point
├── src/                   # Frontend code
│   ├── components/        # Reusable UI components
│   │   ├── Forms/         # Form components (Input, Button)
│   │   ├── Layout/        # Layout components (Header, Layout)
│   │   └── Tasks/         # Task-specific components
│   ├── contexts/          # React contexts
│   │   └── AuthContext.tsx # Authentication context
│   ├── hooks/             # Custom React hooks
│   │   └── useAuth.ts     # Authentication hook
│   ├── pages/             # Page components
│   │   ├── Login.tsx      # Login page
│   │   ├── Register.tsx   # Registration page
│   │   ├── Dashboard.tsx  # Main dashboard
│   │   └── Profile.tsx    # User profile page
│   └── App.tsx            # Main App component
```

## 🛠 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taskflow-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   Update the `.env` file with your configuration:
   ```
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   PORT=3001
   NODE_ENV=development
   ```

4. **Start the application**
   ```bash
   npm run dev
   ```

   This starts both the frontend (port 5173) and backend (port 3001) concurrently.

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)

### Tasks
- `GET /api/tasks` - Get all user tasks with filtering (protected)
- `POST /api/tasks` - Create new task (protected)
- `GET /api/tasks/:id` - Get specific task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

### Query Parameters for Tasks
- `search` - Search in title and description
- `status` - Filter by status (todo, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)

## 🧪 Testing with Postman

Import the following collection for API testing:

```json
{
  "info": { "name": "TaskFlow API" },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "raw": "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"password123\"}"
        },
        "url": "http://localhost:3001/api/auth/register"
      }
    },
    {
      "name": "Login",
      "request": {
        "method": "POST",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "raw": "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
        },
        "url": "http://localhost:3001/api/auth/login"
      }
    },
    {
      "name": "Get Tasks",
      "request": {
        "method": "GET",
        "header": [{ "key": "Authorization", "value": "Bearer {{token}}" }],
        "url": "http://localhost:3001/api/tasks"
      }
    },
    {
      "name": "Create Task",
      "request": {
        "method": "POST",
        "header": [
          { "key": "Content-Type", "value": "application/json" },
          { "key": "Authorization", "value": "Bearer {{token}}" }
        ],
        "body": {
          "raw": "{\"title\":\"Sample Task\",\"description\":\"Task description\",\"priority\":\"medium\"}"
        },
        "url": "http://localhost:3001/api/tasks"
      }
    }
  ]
}
```

## 📈 Scaling for Production

### Database Migration
Replace the file-based database with a proper database:

1. **MongoDB Setup**
   ```javascript
   import mongoose from 'mongoose';
   
   const userSchema = new mongoose.Schema({
     name: String,
     email: { type: String, unique: true },
     password: String
   });
   
   export const User = mongoose.model('User', userSchema);
   ```

2. **PostgreSQL Setup**
   ```javascript
   import pkg from 'pg';
   const { Pool } = pkg;
   
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL
   });
   ```

### Production Deployment

1. **Environment Variables**
   ```bash
   JWT_SECRET=strong-production-secret-key
   NODE_ENV=production
   DATABASE_URL=your-database-connection-string
   FRONTEND_URL=https://yourdomain.com
   ```

2. **Docker Setup**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   RUN npm run build
   EXPOSE 3001
   CMD ["npm", "start"]
   ```

3. **Load Balancing & Caching**
   - Use Redis for session storage and caching
   - Implement horizontal scaling with load balancers
   - Add database connection pooling
   - Use CDN for static asset delivery

### Security Enhancements
- Implement refresh token rotation
- Add API rate limiting per user
- Use HTTPS in production
- Implement input sanitization for XSS prevention
- Add request logging and monitoring

## 🎯 Key Features Demonstrated

- **JWT Authentication** with secure token handling
- **Protected Routes** on both frontend and backend
- **CRUD Operations** with full task management
- **Real-time UI Updates** with optimistic updates
- **Form Validation** with proper error handling
- **Responsive Design** with mobile-first approach
- **Search & Filter** functionality
- **User Profile Management**
- **Security Best Practices** throughout the application

## 🚀 Live Demo

Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api

Test credentials:
- Create a new account via registration
- Or use the demo endpoints with Postman

---

This application demonstrates production-ready code with proper security practices, scalable architecture, and modern development patterns suitable for a frontend developer intern assignment.