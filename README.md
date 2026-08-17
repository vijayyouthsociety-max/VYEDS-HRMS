# VYEDS HRMS - Human Resources Management System

A modern, full-stack HR Management System built with React, Node.js, Express, and MongoDB.

## 🚀 Quick Start Guide

### Option 1: Using Docker (Recommended - Easiest)

```bash
# Clone the repository
git clone https://github.com/vijayyouthsociety-max/VYEDS-HRMS.git
cd VYEDS-HRMS

# Start the application with Docker
docker-compose up

# Application will be available at:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# MongoDB: localhost:27017
```

### Option 2: Manual Installation (Without Docker)

#### Backend Setup:
```bash
# Install backend dependencies
npm install

# Create .env file
cp .env.example .env

# Start backend server
npm start

# Backend runs on http://localhost:5000
```

#### Frontend Setup (in another terminal):
```bash
cd client

# Install frontend dependencies
npm install

# Start frontend development server
npm start

# Frontend runs on http://localhost:3000
```

## 📁 Project Structure

```
VYEDS-HRMS/
├── server.js                 # Backend entry point
├── package.json             # Backend dependencies
├── .env.example             # Environment variables template
├── docker-compose.yml       # Docker configuration
├── Dockerfile.backend       # Backend Docker image
├── Dockerfile.frontend      # Frontend Docker image
└── client/                  # React frontend
    ├── public/
    ├── src/
    │   ├── App.js          # Main React component
    │   ├── App.css         # Styles
    │   └── index.js        # React entry point
    └── package.json        # Frontend dependencies
```

## 🔐 Login Credentials

```
Email: admin@vyeds.com (or any email)
Password: any password

Note: Demo mode accepts any credentials for testing
```

## 📊 API Endpoints

- `GET /api/health` - Check server status
- `GET /api/employees` - Get all employees
- `POST /api/login` - User login

## 🛠️ Features

✅ Employee Management
✅ Login/Authentication
✅ Dashboard with Statistics
✅ Employee Directory
✅ Responsive UI
✅ Real-time API Integration

## 🔧 Technology Stack

**Frontend:**
- React 18
- React Router
- Axios
- CSS3

**Backend:**
- Node.js
- Express
- MongoDB
- JWT Authentication

**DevOps:**
- Docker
- Docker Compose

## 📝 Environment Variables

Create a `.env` file:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vyeds-hrms
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

## 🚨 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5000
kill -9 $(lsof -t -i:5000)
# Or use different port in .env
```

**MongoDB connection error?**
- Make sure MongoDB is running
- Check MONGODB_URI in .env file
- If using Docker, ensure mongodb service is running: `docker-compose up mongodb`

**Cannot connect to backend from frontend?**
- Check backend is running on http://localhost:5000
- Verify proxy setting in client/package.json
- Check CORS is enabled in server.js

## 📞 Support

For issues or questions, contact: vijayyouthsociety@gmail.com

## 📄 License

ISC
