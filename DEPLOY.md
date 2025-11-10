# Deployment notes

## Frontend (Vercel)
1. Create a Vercel account at https://vercel.com
2. Import the repository & set the root to `/frontend`
3. No build step needed for static HTML — deploy directly.

## Backend (Railway)
1. Create a Railway account at https://railway.app
2. Create a new project > Deploy from GitHub
3. Select the `backend/` folder or set project to run `node server.js`
4. Railway exposes a public URL — copy it and set it as `SOCKET_URL` in the frontend if hosting frontend separately.

## To push this repo to GitHub (manual)
```bash
git init
git add .
git commit -m "Initial commit — buzzer app"
gh repo create <repo-name> --public --source=. --remote=origin
git push origin main
```
(or create the repo on GitHub web and push)
