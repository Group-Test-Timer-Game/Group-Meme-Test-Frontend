# TurnLab frontend

A classroom challenge timer built with Next.js. The Express/PostgreSQL service lives in the separate Group-Meme-Test-Backend repository.

Run `npm install`, copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_API_URL` to the backend origin, and run `npm run dev`. Open http://localhost:3000. Start the backend separately.

For Vercel, set `NEXT_PUBLIC_API_URL` to the HTTPS URL of your VPS API and redeploy. Add the exact Vercel frontend URL to `FRONTEND_ORIGIN` on the backend. An HTTPS frontend requires an HTTPS API.

The initial roster and teams are examples. Classroom data and timer state are saved in PostgreSQL through the backend. Each team receives two randomized rounds and equal turns for its own members. The current version is designed for one teacher editing at a time; conflicting edits require a reload.
