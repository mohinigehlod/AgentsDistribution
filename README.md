# Agent Distributor

A web application for managing agents and their contacts with admin dashboard functionality.

## Project Structure

```
├── backend/               # Backend Node.js application
│   ├── config/           # Database configuration
│   ├── middleware/       # Authentication middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   └── server.js        # Main server file
│
└── frontend1/            # Frontend React application
    ├── public/          # Static files
    ├── src/             # Source files
    │   ├── pages/       # React components for pages
    │   ├── CSS/         # Styling files
    │   └── api.js       # API integration
    └── index.html       # Entry HTML file
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB
- npm or yarn

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Password123
```

4. Start the development server:
```bash
npm run dev
```

The backend server will start on http://localhost:5000

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend1
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory with:
```
VITE_API_URL=http://localhost:5000/
```

4. Start the development server:
```bash
npm run dev
```

The frontend application will start on http://localhost:5173

## Features

- User Authentication (Admin Login)
- Dashboard with Agent Management
- Contact Management
- File Upload functionality
- Responsive Design

## Available Scripts

### Backend
- `npm start`: Start the production server
- `npm run dev`: Start the development server with hot-reload

### Frontend
- `npm run dev`: Start the development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads
- CSV and XLSX parsing

### Frontend
- React 19
- React Router DOM
- Vite
- CSS Modules
- Axios for API calls

## API Routes

- `/api/auth`: Authentication routes
- `/api/agents`: Agent management
- `/api/admin`: Admin dashboard
- `/api/upload`: File upload functionality

## Environment Variables

### Backend
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Server port (default: 5000)

### Frontend
- `VITE_API_URL`: Backend API URL

## License

ISC
