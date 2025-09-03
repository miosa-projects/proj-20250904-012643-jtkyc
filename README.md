# Todo List Application

A full-stack todo list application built with React frontend and Node.js backend.

## Features

- Add new todos
- Mark todos as complete/incomplete
- Delete todos
- Persistent storage with PostgreSQL
- RESTful API
- Docker support

## Tech Stack

### Frontend
- React 18
- Axios for API calls
- CSS for styling

### Backend
- Node.js with Express
- PostgreSQL database
- RESTful API design

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL
- Docker (optional)

## Local Development Setup

### 1. Database Setup

```bash
# Create database
createdb todos

# Run schema
psql -d todos -f backend/schema.sql
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your database credentials
npm install
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

## Docker Setup

The easiest way to run the application is using Docker Compose:

```bash
# Build and run all services
docker-compose up --build

# Services will be available at:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000
# - PostgreSQL: localhost:5432
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Project Structure

```
.
├── backend/
│   ├── app.js
│   ├── routes/
│   │   └── todos.js
│   ├── tests/
│   │   └── todos.test.js
│   ├── schema.sql
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Environment Variables

### Backend (.env)
```
PORT=5000
DATABASE_URL=postgres://user:password@localhost:5432/todos
```

## Development Tips

- The frontend is configured to proxy API requests to the backend during development
- Use `npm run dev` in the backend directory for auto-restart during development
- The database schema includes an index on created_at for better performance