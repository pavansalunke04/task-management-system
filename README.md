# Task Management System (MERN)

A full-stack task manager built with **MongoDB, Express, React, Node.js**.

## Features
- Register / Login with JWT authentication (passwords hashed with bcrypt)
- Create, read, update, delete tasks (each user sees only their own)
- Status (To Do / In Progress / Done), priority, category, due date
- Search, filter, and sort tasks
- Dashboard stats: total, to-do, in-progress, done, overdue

## Folder structure
```
task-management-system/
├── server/   (Express API: models, controllers, routes, middleware)
└── client/   (React app: pages, components, context, api)
```

## Setup
1. Install Node.js (v18+) and MongoDB (local) or use MongoDB Atlas.
2. From the project root:
   ```
   npm install
   npm run install-all
   ```
3. Edit `server/.env` (already created from `.env.example`). Set `MONGO_URI` and a strong `JWT_SECRET`.
4. Run both server and client together:
   ```
   npm run dev
   ```
   - API: http://localhost:5000
   - App: http://localhost:3000

## API endpoints
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Create account | No |
| POST | /api/auth/login | Login, returns JWT | No |
| GET | /api/auth/me | Current user | Yes |
| GET | /api/tasks | List tasks (?status, priority, search, sort) | Yes |
| GET | /api/tasks/stats | Task counts | Yes |
| POST | /api/tasks | Create task | Yes |
| PUT | /api/tasks/:id | Update task | Yes |
| DELETE | /api/tasks/:id | Delete task | Yes |

Send the token as: `Authorization: Bearer <token>`

## Ideas to extend
Drag-and-drop Kanban board, task sharing/teams, email reminders, file attachments, unit tests (Jest + Supertest), deployment (Render + Vercel + Atlas).
