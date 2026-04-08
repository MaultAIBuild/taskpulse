# TaskPulse

Lightweight task management REST API built with Express + TypeScript.

## Quick Start

```bash
npm install
npm run build
npm start
```

## Development

```bash
npm run dev    # Run with ts-node
npm test       # Run tests
npm run lint   # Lint code
```

## API

| Method | Path             | Description        |
|--------|------------------|--------------------|
| GET    | /api/tasks       | List all tasks     |
| POST   | /api/tasks       | Create a task      |
| PATCH  | /api/tasks/:id   | Update a task      |
| DELETE | /api/tasks/:id   | Delete a task      |
| GET    | /health          | Health check       |

## Docker

```bash
docker compose up --build
```

## Environment

Copy `.env.example` to `.env` and adjust as needed.
