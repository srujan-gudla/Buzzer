# Buzzer — Real-time buzzer web app

This repository contains a minimal real-time buzzer web app built with Socket.IO.

## Structure
- `backend/` — Node.js + Express + Socket.IO server
- `frontend/` — Static HTML/CSS/JS UI (can be hosted on Vercel / GitHub Pages)

## Quick start (local)
1. Backend
   ```bash
   cd backend
   npm install
   npm start
   ```
   Server defaults to `http://localhost:3000`

2. Frontend
   Open `frontend/index.html` in your browser (or host it on Vercel / GitHub Pages).

## Deployment
- Frontend: Vercel, Netlify, or GitHub Pages
- Backend: Railway, Render, Heroku (use `PORT` environment variable)

For CI/CD examples, see `.github/workflows/` (optional).

## If you want me to create the GitHub repo for you
- Option A: I can push this repo to your GitHub if you provide a **Personal Access Token** with `repo` scope.
- Option B: I will give you the zip and exact commands to create the repo and push locally.

## License
MIT
