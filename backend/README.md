# Workspace Pro — Backend
 
REST API for shared workspaces and notes, with JWT authentication and role-based permissions.
 
## Tech Stack
 
Node.js, Express 5, MongoDB (Mongoose), JWT, bcrypt, Joi, Jest and Supertest.
 
## Getting Started
 
Requirements: Node.js 20.19 or newer, and MongoDB (local or Atlas).
 
```bash
cd backend
npm install
npm run dev
```
 
The server runs on `http://localhost:5000` by default.
 
## Environment Variables
 
Create `backend/.env`:
 
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/workspace
MONGO_URI_TEST=mongodb://127.0.0.1:27017/workspace_test
JWT_ACCESS_SECRET=replace_with_a_long_random_string
JWT_REFRESH_SECRET=replace_with_another_long_random_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
 
## Scripts
 
| Command | Description |
|---|---|
| `npm run dev` | Start with auto-reload |
| `npm start` | Start for production |
| `npm test` | Run tests |
 
> **Warning:** tests drop the `MONGO_URI_TEST` database. Never point it at real data.
 
## Authentication
 
- Login and register return an access token (valid for 15 minutes).
- Send it as `Authorization: Bearer <token>`.
- The refresh token (valid for 7 days) is stored in an `httpOnly` cookie.
- Browser clients must send requests with `credentials: 'include'`.
 
## API Endpoints
 
### Users
 
| Method | Endpoint | Body |
|---|---|---|
| POST | `/api/users/register` | `username`, `email`, `password` |
| POST | `/api/users/login` | `email`, `password` |
| POST | `/api/users/refresh` | cookie only |
| POST | `/api/users/logout` | none |
 
### Workspaces (auth required)
 
| Method | Endpoint | Body | Access |
|---|---|---|---|
| GET | `/api/workspaces` | | Any user (own and joined) |
| POST | `/api/workspaces` | `name` | Any user |
| PATCH | `/api/workspaces/:workspaceId` | `name` | Owner |
| DELETE | `/api/workspaces/:workspaceId` | | Owner |
| POST | `/api/workspaces/:workspaceId/members` | `email` | Owner |
| DELETE | `/api/workspaces/:workspaceId/members/:memberId` | | Owner |
 
Deleting a workspace also deletes its notes.
 
### Notes (auth required)
 
| Method | Endpoint | Body | Access |
|---|---|---|---|
| GET | `/api/notes/:workspaceId` | | Member |
| POST | `/api/notes/:workspaceId` | `title`, `content` | Member |
| PATCH | `/api/notes/:workspaceId/notes/:noteId` | `title`, `content`, `isPinned` | Note creator or owner |
| DELETE | `/api/notes/:workspaceId/notes/:noteId` | | Note creator or owner |
 
## Rate Limits
 
- All `/api` routes: 100 requests per 15 minutes.
- Register and login: 10 requests per 15 minutes.
 
## Project Structure
 
```
backend/src
├── config/         # database and rate limiting
├── controllers/    # request and response handling
├── services/       # business logic
├── repositories/   # database queries
├── models/         # Mongoose schemas
├── routes/
├── middlewares/    # auth, permissions, validation, errors
├── validations/    # Joi schemas
├── utils/
└── tests/
```
 