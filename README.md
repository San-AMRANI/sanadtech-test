# SanadTech Test — Project Setup

This document explains the repository structure, the layered architecture used, and how to run the application both locally and inside Docker.

## Project Overview

- Frontend: Next.js (app directory) with React components under `src/components`.
- Backend: Organized as a layered Node/TypeScript backend inside `src/backend` (controllers, services, repositories, models, database). There is also a Next.js API route in `src/app/api/users/route.ts` that exposes endpoints to the frontend.
- Database: Lightweight SQLite database configured and initialized in `src/backend/database/sqlite.ts`.

## File Structure (key files)

- `app/` — Next.js app pages and global CSS
  - `app/page.tsx` — main page
  - `app/layout.tsx` — top-level layout
  - `app/api/users/route.ts` — API route for user endpoints
- `backend/`
  - `controllers/UserController.ts` — controller layer handling requests
  - `services/UserService.ts` — business logic
  - `repositories/UserRepository.ts` — DB access
  - `models/User.ts` — data model
  - `database/sqlite.ts` — SQLite connection/setup
- `components/` — React components used by the app (e.g. `UserList.tsx`, `LetterMenu.tsx`)
- `lib/userService.ts` — small client/helper used by frontend to call backend logic
- `types/User.ts` — shared TypeScript types

## Layered Architecture

The project follows a classical layered architecture to separate concerns:

- Presentation/API layer: Next.js pages and `app/api/*` routes — handle HTTP, return responses.
- Controller layer: `UserController.ts` — receives requests from API routes and coordinates work.
- Service layer: `UserService.ts` — contains business rules and orchestration logic.
- Repository (Data) layer: `UserRepository.ts` — low-level data access (SQL queries, ORM calls).
- Model layer: `models/User.ts` and `types/User.ts` — DTOs and domain models.
- Database layer: `database/sqlite.ts` — connection and DB initialization (SQLite).

This separation makes the code readable, easier to test and maintain: controllers stay thin, services hold logic, and repositories encapsulate persistence concerns.


## Local environment specifics

- **SQLite:** The app uses SQLite and will create `src/backend/database/users.sqlite` automatically if not exist. 
- **Environment variables:**  
  - For frontend code, use variables prefixed with `NEXT_PUBLIC_` (e.g. `NEXT_PUBLIC_MAX_LIMIT`) in `.env`.
  - For backend code, add variables `MAX_LIMIT` .

Example `.env` (create in the project root if needed):

```
# Frontend config
NEXT_PUBLIC_MAX_LIMIT=100

# Backend config
MAX_LIMIT=100
```
- No other DB setup is required.

## Local Development 

Prerequisites:

- Node.js (v20+)

Steps:

1. Install dependencies

```bash
npm install
```

2. Start the development server (Next.js) with hot reload

```bash
npm run dev
```

3. Open the app in your browser:

http://localhost:3000

Production build and run:

```bash
npm run build
npm run start
```

## Docker: Build & Run

Prerequisites:

- Docker (Docker Desktop) installed and running.

Build image:

```bash
docker build -t sanadtech_test:latest .
```

Run container (production):

```bash
docker run --rm -p 3000:3000 --name sanadtech_test sanadtech_test:latest
```

Access the app at http://localhost:3000
