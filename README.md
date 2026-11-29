<h1 align="center">🏋️ IronPeak Fitness: Full-Stack Gym Website 🔥</h1>

<p align="center">
  <img src="docs/banner.png" alt="IronPeak Fitness banner" width="100%" />
</p>

<p align="center">
  A modern, mobile-first gym website with online membership requests and a secure admin dashboard.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white" alt="Vite" />
</p>

<p align="center">
  <a href="https://future-fs-03-one-peach.vercel.app"><b>Live site</b></a> ·
  <a href="https://ironpeak-api-dcuo.onrender.com/api/health"><b>API health check</b></a>
</p>

<p align="center">
  <img src="docs/showcase.png" alt="IronPeak screens" width="100%" />
</p>

---

## About

IronPeak is a demo gym brand built as **Task 3** of the **Future Interns** Full Stack Web Development internship. It shows a complete client project: a polished public website that turns visitors into leads, and an admin dashboard where the owner manages every membership request.

## Table of contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [API reference](#api-reference)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Future improvements](#future-improvements)
- [Author](#author)

## Features

### Public website

- Responsive dark and orange design, mobile first
- SEO meta tags and social preview tags
- Filterable class schedule by type (strength, HIIT, cardio, boxing, yoga)
- Coach profiles, membership plans and member results
- BMI calculator
- Join form saved to MongoDB, with an email notification to the owner
- WhatsApp quick-contact button
- Scroll animations and animated counters

### Admin dashboard

- Secure login with JWT
- Stat cards that double as status filters
- Search by name, email or phone
- Update request status (new, contacted, joined)
- Delete requests
- Export requests to CSV

### API and security

- Input validation on every public endpoint
- Rate limiting on the join form and on login
- Passwords hashed with bcrypt
- Protected admin routes

## Screenshots

### Public website

![Hero](docs/screenshots/hero.png)

| Why us | Classes |
| --- | --- |
| ![Why us](docs/screenshots/why-us.png) | ![Classes](docs/screenshots/classes.png) |

| Coaches | Plans |
| --- | --- |
| ![Coaches](docs/screenshots/trainers.png) | ![Plans](docs/screenshots/plans.png) |

| BMI calculator | Join form |
| --- | --- |
| ![BMI calculator](docs/screenshots/bmi.png) | ![Join form](docs/screenshots/join.png) |

### Admin

| Login | Dashboard |
| --- | --- |
| ![Admin login](docs/screenshots/login.png) | ![Admin dashboard](docs/screenshots/dashboard.png) |

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Auth and security | JWT, bcryptjs, express-validator, express-rate-limit |
| Email | Nodemailer |
| Deployment | Vercel (frontend), Render (backend) |

## Getting started

### Prerequisites

- Node.js 18 or newer
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Clone the repository

```bash
git clone https://github.com/codewithyusa/FUTURE_FS_03.git
cd FUTURE_FS_03
```

### 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env     # Windows: copy .env.example .env
```

Fill in `.env` (see the table below), then:

```bash
npm run seed             # creates the admin user
npm run dev              # starts the API on http://localhost:8080
```

### 3. Start the frontend

In a new terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```
VITE_API_URL=http://localhost:8080/api
```

Then run:

```bash
npm run dev
```

Open `http://localhost:5173`. The admin panel is at `/admin`.

## Environment variables

### Backend (`backend/.env`)

| Name | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | API port (default 8080) |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used to sign admin tokens |
| `CLIENT_URL` | Yes | Frontend URL allowed by CORS |
| `ADMIN_EMAIL` | Yes | Admin email created by `npm run seed` |
| `ADMIN_PASSWORD` | Yes | Admin password created by `npm run seed` |
| `OWNER_EMAIL` | No | Where new request notifications are sent |
| `EMAIL_USER`, `EMAIL_PASS` | No | Gmail address and app password for sending email |

### Frontend (`frontend/.env`)

| Name | Purpose |
| --- | --- |
| `VITE_API_URL` | Base URL of the API, ending in `/api` |

## API reference

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Health check |
| POST | `/api/members` | Public | Submit a membership request |
| GET | `/api/members` | Admin | List requests, with `search` and `status` filters |
| PATCH | `/api/members/:id/status` | Admin | Update a request status |
| DELETE | `/api/members/:id` | Admin | Delete a request |
| POST | `/api/auth/login` | Public | Admin login, returns a JWT |

Admin routes expect the header `Authorization: Bearer <token>`.

## Project structure

```
FUTURE_FS_03/
├── backend/
│   └── src/
│       ├── config/         database connection
│       ├── models/         Member, Admin
│       ├── controllers/    request handlers
│       ├── routes/         API routes
│       ├── middleware/     auth, validation, rate limiting
│       ├── utils/          email, admin seed
│       └── server.js
├── frontend/
│   └── src/
│       ├── api/            API client
│       ├── components/     sections and UI pieces
│       ├── data/           classes, coaches, plans, testimonials
│       ├── hooks/          scroll reveal
│       ├── pages/          home, admin login, dashboard
│       ├── styles/         theme, global and admin styles
│       └── types/          shared TypeScript types
└── docs/                   banner and screenshots
```

## Deployment

**Backend (Render)**

1. Create a new Web Service from this repository.
2. Set the root directory to `backend`, the build command to `npm install` and the start command to `npm start`.
3. Add the environment variables from the table above. Set `CLIENT_URL` to your Vercel URL.
4. In MongoDB Atlas, allow network access for Render.

**Frontend (Vercel)**

1. Import the repository and set the root directory to `frontend`.
2. Add `VITE_API_URL` pointing to your Render URL, ending in `/api`.
3. Deploy. The included `vercel.json` makes routes like `/admin` work on refresh.

The free Render tier sleeps when idle, so the first request after a pause can take about a minute.

## Future improvements

- Member accounts and class booking
- Online payments for membership plans
- Email replies to members from the dashboard
- Multi-admin roles
- Automated tests

## Author

**Yusuf Umer**
[GitHub](https://github.com/codewithyusa) · [Portfolio](https://yusufumer-portfolio.vercel.app)

---

<p align="center">Built for the Future Interns Full Stack Web Development internship. IronPeak is a demo brand.</p>