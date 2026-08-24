# CodeScholar

CodeScholar is a production-style academic MERN application for coding tuition and personalized 1:1 mentorship. Students can discover courses, request demos and mentorship, book sessions, access learning materials, follow progress, and receive status notifications. Mentors and administrators use role-specific workspaces to manage the complete academic workflow.

## Purpose

This university Java & Web Application Development project demonstrates a complete full-stack product rather than a static interface: authenticated REST APIs, role-based authorization, MongoDB relationships, CRUD workflows, responsive dashboards, validation, error states, and persistent notifications.

## Features

- Polished responsive landing page, course catalogue, course details, mentor profile, about and contact pages
- Student registration/login, JWT sessions, profile editing, and password-change API
- Course search and level filtering with paginated API support
- 1:1/counselling booking flow with confirmation, rescheduling, cancellation, completion, meeting link, and notes
- Demo and mentorship requests with status management and mentor assignment
- Published notes, code, video, link, PDF and assignment resources
- Student topic completion, calculated progress percentage, and mentor feedback
- Notification inbox, unread state, mark-one-read and mark-all-read
- Student dashboard with sessions, progress, resources and notifications
- Mentor workspace for assigned bookings, requests, resources and progress
- Admin analytics and management for users, courses, bookings, requests, resources, progress and enquiries
- Loading, empty, API failure, forbidden, and 404 states
- Seed dataset with eight courses and complete sample activity

## User Roles

| Role | Access |
| --- | --- |
| Student | Own bookings, demos, mentorship, progress, resources, notifications and profile |
| Mentor | Assigned sessions, mentorship workflow, student progress, schedules via confirmed sessions, and resources |
| Admin | All management modules, users, content and analytics |

## Technologies

**Frontend:** React 19, Vite, JavaScript, React Router, Tailwind CSS, Axios, Context API, React Icons, React Hot Toast.

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, express-validator, CORS, dotenv, Morgan and Multer-ready local upload structure.

**Development:** Nodemon, ESLint and concurrently.

## Architecture

```text
React + Context + Tailwind
          ↓ Axios / JWT
Express REST API (/api)
          ↓ Controllers / Services
Mongoose models
          ↓
MongoDB
```

Routes contain validation and authorization only; controllers implement application workflows; models define persistence and relationships. Central middleware handles authentication, validation, not-found responses, and errors.

## Folder Structure

```text
codescholar/
├── client/
│   ├── src/
│   │   ├── api/             # Axios client and response helpers
│   │   ├── components/      # Common and layout components
│   │   ├── context/         # Authentication state
│   │   ├── pages/           # Public, auth, student and admin pages
│   │   ├── routes/          # Protected/role route guards
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── .env.example
├── server/
│   ├── config/              # MongoDB connection
│   ├── controllers/         # Business workflows
│   ├── middleware/          # JWT, RBAC, validation, errors
│   ├── models/              # Nine Mongoose domain models
│   ├── routes/              # REST route modules
│   ├── seed/                # Development seed
│   ├── utils/               # API, async and notification helpers
│   ├── app.js
│   ├── server.js
│   └── .env.example
├── package.json
└── README.md
```

## Installation

Requirements: Node.js 20+, npm, and MongoDB 7+ (local MongoDB or an Atlas URI).

```bash
git clone <repository-url>
cd codescholar
npm install
npm run install-all
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Set a strong development `JWT_SECRET` and confirm `MONGO_URI`, then start MongoDB and run:

```bash
npm run seed
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

Other commands:

```bash
npm run build              # production client build
npm run lint               # client and server lint
npm run server             # API only with nodemon
npm run client             # Vite only
```

## Environment Variables

Server variables are documented in `server/.env.example`:

- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: long random signing secret (required)
- `JWT_EXPIRES_IN`: token lifetime, defaults to `7d`
- `CLIENT_URL`: allowed browser origin; comma-separate multiple origins
- Cloudinary and email fields are optional and blank by default

The client uses `VITE_API_URL`, normally `http://localhost:5000/api`.

The app does not require Cloudinary, email, sockets, or paid services. Resources support normal external/file URLs. No payment gateway is included; bookings retain a Phase 1 payment-status field.

## Demo Credentials

Development only. All seeded accounts use `Password123!`.

| Role | Email |
| --- | --- |
| Admin | `admin@codescholar.dev` |
| Mentor | `mentor@codescholar.dev` |
| Student | `student@codescholar.dev` |
| Second student | `student2@codescholar.dev` |

Never reuse these credentials in production. The password appears only in the development seed script and is hashed before MongoDB storage.

## Major API Endpoints

All responses use `{ success, message, data }`; list responses may include `meta`.

| Module | Endpoints |
| --- | --- |
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `PUT /auth/profile`, `PUT /auth/change-password` |
| Courses | `GET /courses`, `GET /courses/:slug`, admin `POST/PUT/DELETE /courses` |
| Bookings | `POST /bookings`, `GET /bookings/my`, `GET /bookings/:id`, `PUT /bookings/:id/cancel`, staff list/status routes |
| Demo | `POST /demo-requests`, `GET /demo-requests/my`, staff list/status routes |
| Mentorship | `POST /mentorship`, `GET /mentorship/my`, detail/cancel, staff list/status routes |
| Resources | `GET /resources`, `GET /resources/:id`, staff `POST/PUT/DELETE` |
| Progress | `GET /progress/my`, staff list, upsert and update routes |
| Notifications | `GET /notifications`, `PUT /notifications/:id/read`, `PUT /notifications/read-all` |
| Contact | `POST /contact`, admin list/status/delete routes |
| Admin | `GET /admin/stats`, user list/detail/update/status routes |

Private document controllers enforce ownership: changing a URL identifier cannot expose another student's booking, mentorship, notification or progress data.

## Database Models

`User`, `Course`, `Booking`, `DemoRequest`, `MentorshipRequest`, `Resource`, `Progress`, `Contact`, and `Notification`. ObjectId references are populated only where useful. Progress has a unique student/course pair, users have unique normalized emails, and passwords are excluded from queries and JSON.

## Security Notes

- Passwords are bcrypt-hashed with cost 12 and never returned by the API.
- JWTs are verified centrally; role middleware protects staff/admin operations.
- Server validation, Mongoose validation, ObjectId error handling, CORS, payload limits, and centralized errors are enabled.
- The academic client stores JWTs in `localStorage`, as permitted by the brief. This is convenient for demonstration but an XSS flaw could expose the token. A production deployment should prefer secure, same-site, HTTP-only cookies plus CSRF controls and a strict Content Security Policy.
- Keep `.env` files out of Git and rotate any leaked JWT secret.

## Screenshots

Add real project screenshots after running locally:

- `docs/screenshots/home.png` — landing page
- `docs/screenshots/student-dashboard.png` — student workspace
- `docs/screenshots/admin-dashboard.png` — admin workspace

These are placeholders only; no fictional screenshots are included.

## Future Enhancements

- Stripe/Razorpay payment workflow
- Google Calendar and Google Meet or Zoom provisioning
- Email delivery and real-time Socket.io notifications
- Direct Cloudinary/local multipart upload UI
- Video lessons, graded assignments, reviews and certificates
- Automated API/integration and accessibility test suites

## Academic Context

CodeScholar demonstrates MERN architecture, REST APIs, CRUD operations, authentication and authorization, MongoDB relationships, responsive React interfaces, reusable component design, validation, role-based dashboards, and a coherent full-stack academic workflow.
