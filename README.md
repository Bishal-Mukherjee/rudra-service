# 🐬 RUDRA App Service — Freshwater Species Reporting/Sighting System

This is the backend service that powers the mobile app used by volunteers to report or record sightings of freshwater species.

---

## 📦 Tech Stack

- **Node.js**
- **Express.js + TypeScript**
- **PostgreSQL (Supabase / RDS)**
- **Supabase Storage**
- **Redis (Caching)**
- **Twilio (SMS Verification)**
- **Docker** & **Fly.io** (Deployment)

---

## 📂 Project Structure

```bash
.
├── src/
│   ├── alias.ts
│   ├── index.ts
│   ├── config/
│   │   ├── config.ts
│   │   ├── db.ts
│   │   └── redis.ts
│   ├── constants/
│   │   └── constants.ts
│   ├── controllers/
│   │   ├── auth/
│   │   ├── module/
│   │   ├── notifications/
│   │   ├── question/
│   │   ├── region/
│   │   ├── reporting/
│   │   ├── resource/
│   │   ├── sighting/
│   │   ├── species/
│   │   ├── submission/
│   │   ├── tier/
│   │   └── user/
│   ├── middlewares/
│   │   ├── authenticate.ts
│   │   └── error-handler.ts
│   ├── routes/
│   │   ├── auth/
│   │   ├── module/
│   │   ├── notifications/
│   │   ├── questions/
│   │   ├── region/
│   │   ├── reporting/
│   │   ├── resource/
│   │   ├── sighting/
│   │   ├── species/
│   │   ├── submission/
│   │   ├── tier/
│   │   └── user/
│   │   └── index.ts
│   └── utils/
│       ├── file-upload.ts
│       ├── rate-limit.ts
│       ├── static-lookup.ts
│       ├── strings.ts
│       └── twilio.ts
├── .env
├── .eslintrc.js
├── .gitignore
├── .prettierrc
├── Dockerfile
├── fly.toml
├── nodemon.json
├── package.json
├── README.md
├── tsconfig.json
└── .github/
    └── workflows/
        └── fly-deploy.yml
```

---

## 🚀 Getting Started

1. **Install dependencies:**

   ```sh
   npm install
   ```

2. **Configure environment:**
   - Add `.env.development` or `.env.staging` and fill in required values (DB, Redis, Twilio, Supabase, etc).

3. **Run in development:**

   ```sh
   npm run dev
   ```

4. **Build for production:**

   ```sh
   npm run build
   ```

5. **Start production server:**
   ```sh
   npm run start:dist
   ```

---

## Fly.io

One-time setup:

```sh
fly auth login
fly apps create rudra-app-service
fly secrets set --stage KEY=value
fly deploy
```

Pushes to `main` deploy with GitHub Actions. Add a repository secret named `FLY_API_TOKEN` (`fly tokens create deploy -a rudra-app-service`).

The image listens on `0.0.0.0:$PORT` (Fly sets `PORT` to 8080). Machine health checks `GET /health`. Runtime secrets are injected by Fly; they are not baked into the image. `NODE_ENV=production` is set in `fly.toml`, so `.env.development` and `.env.staging` are not loaded in the cloud.

---

## 🛡️ Lint & Format

- Lint code:
  ```sh
  npm run lint
  ```
- Type check:
  ```sh
  npm run typecheck
  ```

---

## 📖 API Overview

- All endpoints are prefixed with `/api/v1`
- Authentication required for most routes (JWT Bearer token)
- Key modules:
  - Auth (OTP via Twilio)
  - Sighting & Reporting (CRUD)
  - Species, Region, Tier, Module, Notifications
  - File uploads (Supabase Storage)

### 📚 API Documentation (Swagger)

- **Swagger UI**: `http://localhost:8080/api-docs`

---
