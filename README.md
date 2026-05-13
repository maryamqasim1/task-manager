# Task Manager

A full-stack task management app built with React (Vite) and ASP.NET Core Web API.

## Project Structure

```
task-manager/
├── frontend/   ← React app (Vite)
└── backend/    ← ASP.NET Core Web API (C#)
```

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [.NET 8 SDK](https://dotnet.microsoft.com/download)

## Setup & Run

### Backend

```bash
cd backend
dotnet restore
dotnet run
```

API will start at `http://localhost:5026`  
Swagger UI available at `http://localhost:5026/swagger`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App will start at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/{id}` | Toggle task completed status |
| DELETE | `/api/tasks/{id}` | Delete a task |

## Features

- View all tasks with status badge (Done / Pending)
- Add a new task
- Toggle task complete / incomplete
- Delete a task
