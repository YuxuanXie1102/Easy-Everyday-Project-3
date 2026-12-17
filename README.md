# Easy Everyday / 轻轻过一天

The complete responsive Easy Everyday web app. It includes the calendar, weekly schedule, dated tasks, carry checklist, recurring confirmations, food records, asset trends, expenses, utility tools, themes, dark mode, and Simplified Chinese / Traditional Chinese / English language options.

## Privacy and repository contents

This repository contains application code and visual assets only. It does **not** contain previously entered tasks, item locations, meals, expenses, asset values, photos, profile edits, or database records.

- Browser data starts empty and is stored in `localStorage` until synchronized.
- Server data is stored in PostgreSQL and is never committed to Git.
- Evidence photos are stored in PostgreSQL and are never committed to Git.
- `.env` files and credentials are ignored by Git.
- Built-in labels, empty-state text, and generic confirmation templates are part of the product UI, not user records.

## Run locally

Use Node.js 22.13 or later and a PostgreSQL database:

```sh
cp .env.example .env
# Add your PostgreSQL connection string to .env
npm install
npm start
```

Open `http://localhost:3000`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (Neon works) |
| `PORT` | No | HTTP port; defaults to `3000` |
| `NODE_ENV` | No | Set to `production` on the deployed host |

## Deployment

The app needs a Node.js host because `/api/state` and `/api/evidence` are server endpoints. Vercel can deploy this repository when `DATABASE_URL` is configured in the project environment.

The server creates empty `app_states` and `evidence` tables automatically. Deploying the repository does not copy any existing user database or browser data.

## Project structure

- `public/` — complete browser app and theme artwork
- `server.cjs` — Express server, PostgreSQL state storage, and evidence-photo API
- `migrations/` — earlier Project 2 schema retained for compatibility

