# M. Sc Data Science App Development Game

A classroom challenge timer built with Next.js. The Express/PostgreSQL service lives in the separate Group-Meme-Test-Backend repository.

Run `npm install` and `npm run dev`. Open http://localhost:3000. The frontend connects to the deployed backend at https://api.hextorq.tech/game.

For Vercel, deploy this repository. The backend URL is configured in `app/page.js`. Add the exact Vercel frontend URL to `FRONTEND_ORIGIN` on the backend.

The initial roster and teams are examples. Classroom data and timer state are saved in PostgreSQL through the backend. Each team receives two randomized rounds and equal turns for its own members. The current version is designed for one teacher editing at a time; conflicting edits require a reload.
