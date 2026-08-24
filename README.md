# Udaan.AI Frontend

React + Vite + TypeScript frontend for the Udaan.AI SIH college-level prototype.

## Included changes

- Public landing experience before authentication
- Login and sign-up pages
- JWT session connection to the separate FastAPI backend
- Profile icon in the authenticated navbar
- Profile-completion percentage based on the 5 Start My Match questions
- Saved match answers loaded from the backend
- Existing scheme-matching UI preserved

## Local run

```bash
npm install
cp .env.example .env
npm run dev
```

Set `.env`:

```env
VITE_API_URL=http://localhost:8000
```

## Render Static Site

- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://YOUR-BACKEND.onrender.com`

After the frontend is deployed, set the backend `FRONTEND_ORIGINS` environment variable to the final frontend URL.
