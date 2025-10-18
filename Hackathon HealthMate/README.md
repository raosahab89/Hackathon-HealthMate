# Medical Reports App — Complete (React + Tailwind, Express, MongoDB, Gemini placeholder)

**Goal:** Users upload medical reports (PDF/images), store securely, add vitals, and get AI-powered summaries (Gemini 1.5 Pro/Flash — placeholder included).

## Tech stack
- Frontend: Next.js (Pages router) + Tailwind CSS + Axios
- Backend: Node.js + Express + Mongoose (MongoDB Atlas)
- Storage: Cloudinary (default). Firebase Storage / Supabase optional (code notes included).
- AI: Gemini (Gemini 1.5 Pro / 1.5 Flash) — backend-only integration (placeholder route provided).
- Auth: JWT

## Project structure
```
/api      -> Express backend
/web      -> Next.js frontend
.env.example
README.md
```

---

## Quick start (local)

### Prerequisites
- Node.js 18+
- MongoDB Atlas connection string (or local Mongo)
- Cloudinary account (or Firebase/Supabase) for file storage

### 1) Backend
```bash
cd api
cp .env.example .env
# Edit .env with your values (MONGO_URI, CLOUDINARY_*, JWT_SECRET)
npm install
npm run dev
```
Backend default port is 4000.

### 2) Frontend
```bash
cd web
cp .env.local.example .env.local
# Edit env with BACKEND_URL if backend is remote (default: http://localhost:4000)
npm install
npm run dev
```
Open http://localhost:3000

---

## Features implemented
- Register / Login (JWT)
- Upload report (image/pdf) to Cloudinary
- View report list on Dashboard
- Request AI summary (calls internal mock Gemini route)
- Add manual vitals (BP, Sugar, Weight) and list them on dashboard
- Timeline view (reports + vitals sorted by date)
- Report detail page with AI summary and Urdu/English toggle (mock translation)
- Models: User, Report, AiInsight, Vitals
- Secure routes (JWT middleware)

## Gemini (AI) integration
- `api/routes/gemini.js` contains a **mock** implementation that returns a simple summary.
- To integrate Gemini (Vertex AI / Google GenAI):
  - Use the official Vertex AI Node.js client or REST API.
  - Run the model calls from backend (never from client).
  - Replace the mock implementation in `api/routes/gemini.js` with real calls.
  - Provide credentials via ADC or API key and add instructions in .env.

## Storage alternatives
- Cloudinary is configured by default. To switch to Firebase Storage or Supabase:
  - Replace upload logic in `api/routes/reports.js` using Firebase Admin SDK or Supabase SDK.
  - Save file URLs and any signed URLs similarly.

## Deployment notes
- Frontend: Vercel (Next.js)
- Backend: Render, Heroku, or Cloud Run (if using Vertex AI with ADC, Cloud Run in same GCP project simplifies auth)
- Set environment variables on host providers; do not commit .env.

## Security & privacy notes
- Use HTTPS and proper CORS settings for production.
- Use secure JWT secrets and consider refresh tokens.
- Remove mock Gemini route before production and key-guard all AI endpoints.
- Consider data encryption at rest for sensitive medical files.

