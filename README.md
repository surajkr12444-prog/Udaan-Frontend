# Udaan Frontend

Production-ready React + Vite + TypeScript frontend for the Udaan SIH college-level prototype.

## Included changes

- Public landing UI/UX before authentication
- Login and sign-up pages
- JWT session connection to the Render FastAPI backend
- Profile icon after login
- Profile completion percentage based on the five Start My Match questions
- Match-profile autosave to MongoDB through the backend
- Saved profile details and scheme matches
- GitHub Pages base-path configuration
- GitHub Actions deployment workflow
- Production backend URL already configured

## Production URLs

Frontend: `https://surajkr12444-prog.github.io/Udaan-Frontend/`

Backend: `https://udaan-backend-ktnk.onrender.com`

## Local run

```bash
npm install
cp .env.example .env
npm run dev
```

## GitHub Pages

Open **Settings → Pages** and choose **GitHub Actions** as the Source. The included workflow deploys every push to `main`.

## Backend CORS

Render backend should have:

```text
FRONTEND_ORIGINS=https://surajkr12444-prog.github.io
```
