# Full-stack Todo App (Next.js + Express)

## Structure

- `client/`: Next.js 14 (App Router, TypeScript), Tailwind, TanStack Query
- `server/`: Node.js + Express REST API (in-memory todos + seed data)

## Prerequisites

- Node.js 18+ (recommended)
- npm

## Backend (Express API)

```bash
cd server
npm install
npm run dev
```

Server starts on `http://localhost:4000` by default (set `PORT` to override).

### API endpoints

- `GET    /api/todos`
- `POST   /api/todos`
- `PUT    /api/todos/:id`
- `DELETE /api/todos/:id`
- `PATCH  /api/todos/:id/toggle`

## Frontend (Next.js)

1) Create an env file:

```bash
cd client
copy .env.local.example .env.local
```

2) Install + run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- The backend uses **in-memory** storage (resets on restart) and loads **5 seed todos** on start.
- The frontend reads the API base URL from `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:4000` if not set).

