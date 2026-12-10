# Career Guidance and Information Portal (India)

A full-stack web application built for **Class 10, Class 12, and Undergraduate (UG)** students in India. It guides students in one continuous flow—from discovering interests and exploring careers, to identifying skill gaps with embedded YouTube & free learning resources, comparing Indian education pathways, and applying to jobs and internships (including direct next-step links to the Government of India's National Career Service portal).

## Live Deployment (Vercel)

- **Deployed URL:** https://career-guidance-portal-cqiz1640r-sk-sameer-s-projects.vercel.app/
- **GitHub Repository:** https://github.com/sksameerbasha11-droid/career-guidance-portal
- **Demo Student:** `student@portal.com` / `Student@123`
- **Demo Admin:** `admin@portal.com` / `Admin@123`

---

## Architecture Overview (Frontend • Backend • Database)

| Layer | Folder / Entry File | Technology |
|---|---|---|
| **Frontend** | `frontend/` (`frontend/src/App.jsx`) | React 18, Vite, Tailwind CSS (light/dark mode), React Router v6, Lucide Icons |
| **Backend** | `backend/` (`backend/src/app.js`, `backend/src/index.js`) | Node.js, Express REST API, JWT (`jsonwebtoken`), `bcryptjs`, Helmet, CORS |
| **Database Connection** | `backend/src/database/connection.js` & `backend/src/models/` | MongoDB + Mongoose ODM (cached connection for local + Vercel serverless) |
| **Vercel Serverless Bridge** | `api/index.js` & `vercel.json` | Connects to MongoDB and serves `/api/*` alongside `frontend/dist` |

---

## Folder Structure

```text
career-guidance-portal/
├── frontend/                     # React + Tailwind CSS Frontend
│   ├── package.json
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js            # Proxies /api -> http://localhost:5000
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── api/client.js
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── ThemeContext.jsx
│       ├── utils/formatters.js
│       ├── components/
│       └── pages/
├── backend/                      # Node.js + Express Backend
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── index.js              # Express server entrypoint
│       ├── app.js                # Express app, middleware & REST API routes
│       ├── database/
│       │   └── connection.js     # MongoDB Mongoose connection (local + serverless cached)
│       ├── models/               # Mongoose Schemas (User, Career, Skill, Pathway, Opportunity, Resource, Assessment)
│       ├── controllers/
│       ├── routes/
│       ├── middleware/
│       │   ├── auth.js           # JWT protect, optionalAuth, authorize(role)
│       │   └── errorHandler.js
│       ├── utils/
│       │   └── assessmentScoring.js
│       └── seed/
│           ├── seedData.js       # 16 careers, 49 skills, 34 pathways, 36 opportunities, 32 resources
│           └── seed.js           # Database seed script
├── api/
│   └── index.js                  # Vercel serverless handler wrapping backend/src/app.js
├── vercel.json                   # Vercel build & /api routing configuration
├── package.json                  # Root orchestration scripts (dev, seed, build, start)
├── .env.example                  # Environment variable template
├── .gitignore
└── README.md
```

---

## Local Setup & Run Steps

### 1. Prerequisites

- **Node.js** v18+ (tested on Node.js v22.24.0)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

### 2. Configure Environment Variables

Copy `backend/.env.example` to `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

Default `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/career_portal
JWT_SECRET=replace_with_a_long_random_jwt_secret_key_for_career_portal
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 3. Install Dependencies

From the project root:

```bash
npm run install:all
```

### 4. Seed the Database

Ensure MongoDB is running, then run the seed script from the project root:

```bash
npm run seed
```

This populates:
- **16 Careers** across 7 industries (*Software Engineer, Data Scientist, AI/ML Engineer, Doctor, Nurse, Civil Engineer, Mechanical Engineer, Chartered Accountant, Lawyer, Teacher, Graphic Designer, Journalist, Digital Marketer, Entrepreneur, Pilot, Defence Officer*)
- **49 Skills** (Foundational, Intermediate, Advanced; Technical & Soft) mapped many-to-many with careers
- **34 Indian Education Pathways** across `Class 10`, `Class 12`, and `UG`
- **36 Opportunities** (internships and fresher jobs, including pending listings for Admin moderation)
- **32 Curated Learning Resources** (YouTube channels/playlists, SWAYAM/NPTEL, Google Skillshop, DIKSHA/NCERT, Startup India) integrated into Skills & Dashboard
- **Seeded Accounts:**
  - **Admin:** `admin@portal.com` / `Admin@123`
  - **Demo Student:** `student@portal.com` / `Student@123`

### 5. Run Frontend & Backend Together

```bash
npm run dev
```

Or run separately:

```bash
npm run backend    # Backend Express API on http://localhost:5000
npm run frontend   # Frontend React Vite UI on http://localhost:5173
```

### 6. Production Build

```bash
npm run build
NODE_ENV=production npm start
```

---

## Deploying to Vercel (100% Free — No External Database Required)

This project includes `vercel.json`, `api/index.js`, and a built-in seeded serverless fallback (`backend/src/database/memoryApp.js`) so you can deploy directly on **Vercel's free Hobby plan** with zero database setup:

1. **Import your GitHub repository into Vercel** ([vercel.com/new](https://vercel.com/new)) — leave Root Directory as `./` (Vercel auto-detects `vercel.json`).
2. **Optional Environment Variables** in Vercel Project Settings:
   - `JWT_SECRET` = any random secret string
   - `NODE_ENV` = `production`
   - *(Optional)* `MONGODB_URI` = only needed later if you want permanent cloud persistence in MongoDB Atlas. When `MONGODB_URI` is omitted, the app automatically runs in built-in seeded mode with all 16 careers, 49 skills, 34 pathways, 36 opportunities, 32 YouTube/learning resources, quiz scoring, and demo Student/Admin accounts.
3. Click **Deploy**.

---

## Key REST API Endpoints

| Resource | Endpoints | Access |
|---|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` | Public / JWT |
| Careers | `GET /api/careers`, `GET /api/careers/industries`, `GET /api/careers/:id`, `POST/PUT/DELETE /api/careers` | Public / Admin |
| Skills | `GET /api/skills`, `POST/PUT/DELETE /api/skills` | Public / Admin |
| Pathways | `GET /api/pathways`, `POST/PUT/DELETE /api/pathways` | Public / Admin |
| Opportunities | `GET /api/opportunities`, `POST/PUT/DELETE /api/opportunities`, `PATCH /api/opportunities/:id/status` | Public (`approved`) / Admin |
| Resources | `GET /api/resources`, `POST/PUT/DELETE /api/resources` | Public / Admin |
| Assessments | `GET /api/assessments/questions`, `POST /api/assessments/preview`, `POST /api/assessments`, `GET /api/assessments/latest` | Public / Student |
| Student Profile | `GET /api/users/me/dashboard`, `PUT /api/users/me/stage`, `POST /api/users/me/bookmarks/:careerId`, `PUT /api/users/me/skills` | Authenticated |
| Admin Analytics | `GET /api/admin/analytics` | Admin |

---

## Future NCS / Job-Board API Integration

Opportunities include `source` (`curated`, `ncs_api`, `partner_board`, `community`) and `external_id` fields so an official National Career Service (`ncs.gov.in`) or partner API sync service can push listings into MongoDB with `status: 'pending'` for admin moderation without scraping third-party sites.
