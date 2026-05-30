# 🎓 CollegeCompass India

🚀 **Live Demo:**
https://college-compass-india-five.vercel.app/

A modern full-stack College Discovery Platform for Indian students built using Next.js 15, TypeScript, Prisma ORM, PostgreSQL, Tailwind CSS, and Shadcn UI.

CollegeCompass India helps students discover colleges, compare institutions, explore placements, review fee structures, save favorite colleges, and make informed admission decisions.

---

# 🌐 Live Project

### Production Deployment

🔗 https://college-compass-india-five.vercel.app/

---

# 🚀 Features

## 👤 Authentication

* Student Registration
* Login & Logout
* JWT Authentication
* Protected Routes
* Password Hashing using bcryptjs

---

## 🏫 College Discovery

* Search Colleges
* Advanced Filtering
* College Details
* Courses Offered
* Fee Structure
* Placement Statistics
* NIRF Rankings
* NAAC Accreditation
* Recently Viewed Colleges

---

## ❤️ Saved Colleges

* Save Favorite Colleges
* View Saved Colleges
* Remove Saved Colleges
* Compare Saved Colleges

---

## ⚖️ College Comparison

* Compare 2–3 Colleges Side-by-Side
* Fees Comparison
* Placement Comparison
* Rating Comparison
* NIRF Ranking Comparison
* Save Comparison History
* Share Comparison Links
* Export Comparison as PDF

---

## 📊 Dashboard

* User Profile
* Recently Viewed Colleges
* Saved Colleges
* Saved Comparisons
* Personalized Recommendations

---

## 📝 Reviews

* Student Reviews
* Ratings System
* Review Management

---

## 🛠️ Admin Panel

* Manage Colleges
* Manage Reviews
* Manage Users
* Analytics Dashboard

---

# 🏗️ Tech Stack

## Frontend

* Next.js 15
* React
* TypeScript
* Tailwind CSS
* Shadcn UI
* TanStack Query
* React Hook Form
* Zod Validation

## Backend

* Next.js Route Handlers
* Node.js
* TypeScript

## Database

* PostgreSQL
* Prisma ORM
* Neon Database

## Authentication

* JWT Authentication
* bcryptjs

## Deployment

* Vercel

---

# 📂 Project Structure

```text
college-compass/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── context/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── middleware.ts
│
├── public/
├── .env.local
├── package.json
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/jagtapvarad17-stack/college-compass-india.git

cd college-compass-india
```

---

## Install Dependencies

```bash
npm install
```

---

# 🗄️ Database Setup

Create a PostgreSQL database using Neon.

Add your database credentials inside:

```env
.env
.env.local
```

Example:

```env
DATABASE_URL="postgresql://username:password@host/database?sslmode=require"

JWT_SECRET="collegecompass-secret"

NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

# 🔄 Push Database Schema

```bash
npx prisma db push
```

---

# 🌱 Seed Demo Data

```bash
npm run seed
```

This will create:

* 20 Indian Colleges
* Demo Student Account
* Demo Admin Account
* Reviews
* Courses Data

---

# ▶️ Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# 🔑 Demo Credentials

## Student Account

Email:

```text
student@collegecompass.com
```

Password:

```text
student123
```

---

## Admin Account

Email:

```text
admin@collegecompass.com
```

Password:

```text
admin123
```

---

# 📈 Core Features Implemented

✅ Authentication System

✅ College Search

✅ Advanced Filters

✅ College Details Page

✅ Saved Colleges

✅ College Comparison

✅ Save Comparison History

✅ Recommendation Engine

✅ Reviews System

✅ Admin Dashboard

✅ PDF Export

✅ Responsive Design

✅ PostgreSQL Integration

✅ Prisma ORM

---

# 📊 Project Modules

### Student Module

* Register/Login
* Search Colleges
* Save Colleges
* Compare Colleges
* Save Comparisons
* View Recommendations
* Write Reviews

### Admin Module

* Manage Colleges
* Manage Reviews
* Manage Users
* Analytics Dashboard

---

# 🚀 Deployment

### Live URL

https://college-compass-india-five.vercel.app/

### GitHub Repository

https://github.com/jagtapvarad17-stack/college-compass-india

---

# 🎯 Future Improvements

* College Predictor Tool
* Discussion Forum
* AI-Based Recommendations
* Scholarship Finder
* Admission Alerts
* Mobile Application

---

# 👨‍💻 Developer

### Varad Jagtap

B.Tech Information Technology
Walchand College of Engineering, Sangli

GitHub:
https://github.com/jagtapvarad17-stack

---

# 📜 License

This project was developed for educational purposes, portfolio development, and internship evaluation.
