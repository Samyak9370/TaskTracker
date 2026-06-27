# Task Tracker

A full-stack Task Management application with a React + Tailwind CSS frontend and a Node.js + Express backend.

## Project Structure

```
task-tracker/
├── frontend/          # React app (Vite + Tailwind CSS)
└── backend/           # Express REST API (Node.js)
```

## Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run dev            # runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev            # runs on http://localhost:5173
```

## API Base URL

The frontend points to `http://localhost:5000/api` by default.  
Change `VITE_API_BASE_URL` in `frontend/.env` to override.
