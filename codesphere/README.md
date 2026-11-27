# FireCode — Online Coding Practice Platform (MERN)

FireCode follows the project report's core scope: coding problems, browser IDE, code evaluation, authentication, user progress, leaderboard/profile direction, and an integrated AI tutor. This updated starter uses MongoDB rather than the report's SQL alternative to match the requested MERN stack.

## Features in this starter
- React/Vite practice workspace with Monaco editor
- Problem browsing, difficulty filters, description/examples/hints
- JavaScript, Python, Java and C++ editor modes
- Run interface connected to a Judge0-compatible service
- AI tutor endpoint for hints, explanation and code feedback
- Express API, MongoDB/Mongoose persistence, JWT auth starter
- UI placeholders for progress, saved problems and profile navigation

## Start
1. Install Node.js 18+ and MongoDB (local or Atlas).
2. `cd server`, copy `.env.example` to `.env`, configure it, then `npm install` and `npm run dev`.
3. `cd client`, run `npm install` and `npm run dev`.
4. Open http://localhost:5173.

## Environment
Set `MONGODB_URI`, `JWT_SECRET`, `JUDGE0_URL`, optional `JUDGE0_API_KEY`, and `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL` in server/.env. Keep secrets on the backend only.

## Important
This is a starter implementation, not a production online judge. Problem-specific hidden test evaluation, secure execution quotas, robust sandboxing, authenticated progress records, leaderboard aggregation, and deployment hardening are still required. Never run untrusted code directly on the application server.
