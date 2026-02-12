# Chat (WebSocket)

A simple real-time chat: NestJS backend + React (Vite) frontend, WebSocket for messages.

## Requirements

- **Node.js** 22 (see `.nvmrc` in backend/frontend)
- **Yarn**

## Run the project

### 1. Backend

```bash
cd backend
yarn install
yarn start:dev
```

Runs at **http://127.0.0.1:3333**. WebSocket path: `/ws`. Set `PORT` in `backend/.env.local` if needed.

### 2. Frontend

```bash
cd frontend
yarn install
cp .env.example .env.local   # optional: edit for VITE_WS_URL
yarn dev
```

App runs at **http://localhost:5500**. Enter a username to join; open multiple tabs to chat between users.

## Scripts

| Where     | Command        | Description        |
|----------|----------------|--------------------|
| Backend  | `yarn start:dev` | Dev server (watch) |
| Backend  | `yarn test:e2e`  | E2E tests         |
| Frontend | `yarn dev`       | Dev server        |
| Frontend | `yarn test`      | Unit tests        |
