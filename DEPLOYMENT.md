# CollegeCompass India — Deployment Guide

This guide details the step-by-step process of deploying the CollegeCompass India full-stack Next.js 15 application to production with **Neon PostgreSQL** and **Vercel**.

---

## 1. Setup Neon PostgreSQL Database

1. Go to [Neon Console](https://console.neon.tech/) and sign up / log in.
2. Create a new project named `college-compass`.
3. Select your preferred AWS region (e.g., Singapore `ap-southeast-1` is recommended for India).
4. Copy the connection string (URI) displayed in your dashboard. It looks like:
   `postgresql://neondb_owner:your-password@your-neon-host/neondb?sslmode=require`

---

## 2. Configure Environment Variables

Create or open the `.env.local` file in the root of the `college-compass` directory:

```env
DATABASE_URL="postgresql://neondb_owner:your-password@your-neon-host/neondb?sslmode=require"
JWT_SECRET="generate-a-strong-random-secret-key-for-jwt-signing"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## 3. Push Schema & Seed Database

Ensure dependencies are installed and the database schema is generated. Run these commands locally to push tables and seed mock data:

```bash
# Generate Prisma Client locally
npx prisma generate

# Push the schema structure to Neon Database
npx prisma db push

# Seed the database with 20 Indian colleges, reviews, and demo accounts
npx prisma db seed
```

---

## 4. Test Locally

Run the development server locally to verify the application:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and try:
1. **Explore colleges**: Type in autocomplete search or filter states.
2. **Side-by-Side compare**: Select 2-3 colleges and proceed to the comparison grid.
3. **Log In with Demo Accounts**:
   - **Student Account**: `student@collegecompass.com` / `student123`
   - **Admin Account**: `admin@collegecompass.com` / `admin123`
4. **Export reports**: Download college profiles or comparison matrices to PDF.
5. **Manage Admin**: Try adding colleges, editing info, or deleting reviews in the Admin Panel.

---

## 5. Deploy to Vercel

1. Install the Vercel CLI locally or connect your GitHub repository to [Vercel Dashboard](https://vercel.com).
2. Add your project in Vercel.
3. Go to the project **Settings** > **Environment Variables** and add:
   - `DATABASE_URL` (your Neon connection string)
   - `JWT_SECRET` (your JWT secret)
   - `NEXT_PUBLIC_APP_URL` (your custom Vercel production URL, e.g., `https://your-app.vercel.app`)
4. Vercel will automatically read `vercel.json` and compile:
   - Run `npm run build`
   - Trigger `npx prisma generate` in postinstall to initialize client packages.

🎉 Your platform is now live!
