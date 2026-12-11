# BrainBoost — Interactive Education & Collaborative Code Room Platform

BrainBoost is a full-stack MERN + Socket.IO education platform combining structured courses, interactive quizzes, a shared study notes hub, XP leaderboards, an admin control panel, and real-time collaborative Code Rooms with live chat.

## Key Features

- **Courses, Syllabi & Progress Tracking**: Searchable & filterable course catalog (`/home`), interactive syllabus lessons (`+15 XP`), enrollment (`+25 XP`), and one-click **"Practice in Code Room"** from any lesson (`/course/:id`).
- **Course Quizzes & XP Leaderboard**: MongoDB-backed per-course quizzes (`/api/quizzes/:courseId`, `+30 XP` on passing) and live community rankings (`/leaderboard`).
- **Dynamic Collaborative Code Rooms (`/room`, `/editor_page/:roomId`)**:
  - Create **Public** or **Private** (passcode-protected) rooms with custom topic & language (`JavaScript`, `Python`, `HTML`, `CSS`, `TypeScript`, `Java`, `C++`).
  - Real-time CodeMirror 6 editor synced via Socket.IO and persisted to MongoDB.
  - Sandboxed in-browser JavaScript runner & live HTML/CSS preview iframe.
  - Shared Study Notes tab with **"Publish to Notes Hub"**, plus MongoDB-persisted **Room Chat** supporting text, code snippets, file/image/PDF attachments, and typing indicators.
- **Shared Study Notes Hub (`/notes`)**: Upload text/markdown notes and PDF/image attachments (up to 15MB), filter by subject, like, and bookmark resources.
- **Student Dashboard & Profile (`/dashboard`, `/profile`)**: Track XP, daily login streaks, enrolled course progress, recent rooms, skills, and profile photos (up to 10MB).
- **Restricted Admin Portal (`/adminLogin`, `/admin`)**: Role-isolated admin login, platform analytics, user role/block management, course creation/deletion, active room moderation, contact inquiry review, and demo data seeding (`POST /api/admin/seed`).
- **Modern Dark-Green UI & Themes**: Built with a custom shadcn-inspired dark-green design system, Framer Motion animations, 3D canvas/perspective components (`AuroraCanvas`, `Floating3DOrb`, `TiltedCard`, `SpotlightCard`), and Forest / Midnight / Light theme switching.

## Tech Stack

- **Frontend**: React 18, Vite, React Router, Framer Motion, CodeMirror 6, Socket.IO Client, React Hot Toast, React Icons
- **Backend**: Node.js, Express, Socket.IO, Mongoose (MongoDB), JWT, bcryptjs, Multer

## Project Structure

```text
BrainBoost/
├── backend/
│   ├── controller/       # Auth, profile, and enrollment controllers
│   ├── middleware/       # JWT auth, requireAdmin, and JSON errorHandler
│   ├── models/           # Mongoose schemas (User, Course, Quiz, Room, Note, ContactMessage)
│   ├── routes/           # Auth, profile, course, quiz/leaderboard, room, note, admin routes
│   ├── socket/           # Socket.IO real-time room & chat handlers
│   ├── utils/            # DB connector, seeders, upload config, Node compat shim
│   └── server.js         # Express + Socket.IO entry point
└── frontend/
    ├── public/Images/    # Platform & course imagery
    └── src/
        ├── Styles/       # shadcn design tokens & responsive layout CSS
        ├── components/   # Header, Course, Editor, Admin, Notes, Dashboard, UI/3D
        ├── pages/        # Login, Register, AdminLogin, Dashboard, NotesHub, Leaderboard, AdminPanel
        └── utils/        # Safe fetch helper, file size validation, theme manager
```

## Setup & Running Locally

### 1. Environment Variables (`backend/.env`)

```env
NODE_ENV=development
MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority"
LOCAL_MONGODB_URI="mongodb://127.0.0.1:27017/brainboost"
SECRET_KEY="secret23"
```

*If `MONGODB_URI` is unreachable in development, `db.js` automatically falls back to `LOCAL_MONGODB_URI` (`127.0.0.1:27017`).*

### 2. Install & Start Backend

```bash
cd backend
npm install
npm start
```

On startup, the backend automatically seeds 6 courses, course quizzes, starter notes, demo students/rooms, and the default admin account:
- **Admin Portal**: `/adminLogin`
- **Admin Email**: `admin2026@gmail.com`
- **Admin Password**: `admin2026`
- **Demo Student Password** (e.g. `aarav@brainboost.edu`): `User@123`

### 3. Install & Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Key API Endpoints

| Area | Endpoints |
| :--- | :--- |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/admin/login` |
| **Profile & Contact** | `GET /profile`, `POST /profile`, `PUT /edit-profile`, `POST /contact-form` |
| **Courses & Quizzes** | `GET /api/courses`, `GET /api/courses/:id`, `POST /get-enroll`, `POST /api/courses/progress`, `GET /api/quizzes/:courseId`, `POST /api/quizzes/:courseId/submit`, `GET /api/leaderboard` |
| **Code Rooms & Chat** | `GET /api/rooms`, `POST /api/rooms`, `GET /api/rooms/:roomId`, `POST /api/rooms/:roomId/verify`, `PUT /api/rooms/:roomId`, `DELETE /api/rooms/:roomId`, `GET /chat/:roomId`, `DELETE /chat/:roomId`, `POST /file_upload` |
| **Study Notes** | `GET /api/notes`, `POST /api/notes`, `POST /api/notes/:id/like`, `POST /api/notes/:id/bookmark`, `DELETE /api/notes/:id` |
| **Admin (`requireAdmin`)** | `GET /api/admin/overview`, `POST /api/admin/seed`, `GET/PUT/DELETE /api/admin/users`, `GET/DELETE /api/admin/rooms`, `POST/DELETE /api/admin/courses`, `GET/PUT /api/admin/contacts` |
