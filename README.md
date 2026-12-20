# GameLink — Complete Runnable MVP

A self-contained full-stack prototype for the GameLink global gaming platform.

## What is included
- Responsive landing page
- Gamer Passport concept
- Smart gamer matching API and UI
- Communities + join flow
- Tournament listings + join flow
- Challenges + reputation progression
- Starter direct messaging UI/API
- Free / Pro / Community pricing
- Registration API
- JSON persistence so changes survive server restarts
- Mobile responsive design
- No database or third-party account is required to run the MVP

## Requirements
- Node.js 18+
- npm

## Run it
1. Extract this project.
2. Open a terminal in the project folder.
3. Run:

```bash
npm install
npm start
```

4. Open **http://localhost:3000**.

## Reset demo data
POST `/api/reset` or use a terminal:

```bash
curl -X POST http://localhost:3000/api/reset
```

## Main API endpoints
- `GET /api/health`
- `GET /api/bootstrap`
- `POST /api/register`
- `POST /api/profile/:id`
- `GET /api/match?game=Fortnite&skill=Advanced&style=Competitive`
- `POST /api/community/:id/join`
- `POST /api/tournament/:id/join`
- `POST /api/challenge/:id/complete`
- `POST /api/messages`
- `POST /api/reset`

## Production roadmap
This MVP deliberately avoids real payments, real authentication and real personal-data storage. Before launch, replace the JSON store with PostgreSQL/Supabase, add secure authentication, rate limiting, server-side validation, moderation, reporting/blocking, privacy controls, age-appropriate safeguards, terms/privacy policy and UK GDPR compliance. Add Stripe only after the commercial model and legal requirements are ready. Add WebSockets/Supabase Realtime for real chat, WebRTC + TURN for voice/video, object storage for media and a proper tournament bracket service.

## Product direction
GameLink's differentiator is the combination of **Gamer Passport + Smart Match + Reputation + Communities + Competition + Rewards**. The goal is to make a user's GameLink profile a durable gaming identity rather than another basic social profile.
