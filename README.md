
# Notely — Real-Time MERN Notes Application

Notely is a full-stack notes management application developed as part of the MERN Stack Internship. It allows users to create, manage, search, and organize notes with real-time updates.

## Features

### Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Persistent login
- Logout functionality

### Notes Management
- Create, view, edit, and delete notes
- User-specific note ownership
- Admin access to view and delete notes across users
- Confirmation before deleting notes
- Multiple tags per note

### Search and Organization
- Search notes by title and content
- Filter notes by tags
- Pagination
- Debounced search input

### Real-Time Features
- Socket.io integration
- Real-time notifications when notes are created, updated, or deleted
- Automatic note refresh across connected sessions

### Performance
- MongoDB query optimization
- Database indexing (where configured)
- Debounced search
- React rendering optimization (where implemented)

### Security
- JWT authentication
- Password hashing
- Ownership-based authorization
- Server-side validation
- Authentication rate limiting
- Centralized error handling
- Configurable CORS
- Helmet.js security headers (once implemented)

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- Socket.io Client

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.io
- JSON Web Token
- bcryptjs
- express-rate-limit
- Helmet.js (once implemented)

## Project Structure

```text
MERN Stack Internship Task - 4/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── component/
│   │   └── service/
│   └── .env.example
├── API.md
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Barath-Visuals/MERN-STACK-INTERNSHIP-TASK-4.git
cd "MERN Stack Internship Task - 4"
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`.

Configure:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Real-Time Communication

Socket.io is used to notify connected clients when a note changes.

Event:

`notes:changed`

The event is emitted after:
- Note creation
- Note update
- Note deletion

Clients listen for the event and reload their authorized notes through the protected REST API.

## API Documentation

See [API.md](./API.md) for authentication, notes endpoints, request formats, and response details.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | JWT signing secret |
| CLIENT_URL | Allowed frontend origin |

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API and Socket.io server URL |

Never commit actual `.env` files or credentials.

## Testing

The project can be checked using:

```bash
# Frontend
npm run lint
npm run build

# Backend
npm audit
```

Additional manual testing includes authentication, note CRUD, search, filtering, pagination, and real-time updates across two browser sessions.

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

Production environment variables must use the deployed frontend and backend URLs.

## Author

Developed as part of the MERN Stack Internship — Task 6.
