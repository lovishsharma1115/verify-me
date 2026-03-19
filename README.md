# Verify Me — Authentication & Authorization System

A full-stack authentication system built with Next.js 14, NextAuth, OAuth, TypeScript, and Tailwind CSS.

## Features

- ✅ Google OAuth login
- ✅ GitHub OAuth login
- ✅ Email + Password login
- ✅ Two-Factor Authentication (2FA) with TOTP
- ✅ Role-Based Access Control (RBAC) — Admin, User, Guest
- ✅ Protected routes with middleware
- ✅ Admin panel to view all users
- ✅ SQLite database with Prisma ORM

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Auth**: NextAuth v4
- **Database**: SQLite + Prisma ORM
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **2FA**: otplib + qrcode

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/lovishsharma1115/verify-me.git
cd verify-me
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local` with your credentials:

```env
NEXTAUTH_SECRET=your-random-secret        # openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000

GITHUB_ID=your_github_oauth_client_id
GITHUB_SECRET=your_github_oauth_secret

GOOGLE_ID=your_google_oauth_client_id
GOOGLE_SECRET=your_google_oauth_secret

DATABASE_URL="file:./dev.db"
```

### 3. Set up GitHub OAuth

1. Go to https://github.com/settings/developers
2. New OAuth App
3. Homepage URL: `http://localhost:3000`
4. Callback URL: `http://localhost:3000/api/auth/callback/github`

### 4. Set up Google OAuth

1. Go to https://console.cloud.google.com
2. Create project → APIs & Services → Credentials
3. Create OAuth Client ID (Web application)
4. Redirect URI: `http://localhost:3000/api/auth/callback/google`

### 5. Set up database

```bash
npm run db:push
```

### 6. Run the app

```bash
npm run dev
```

Open http://localhost:3000

## Make yourself Admin

After registering, open Prisma Studio:

```bash
npm run db:studio
```

Find your user → change role to `ADMIN` → Save.

## Deploy to Vercel

1. Push to GitHub
2. Go to vercel.com → Import project
3. Add all environment variables
4. Update OAuth callback URLs to your Vercel URL:
   - `https://your-app.vercel.app/api/auth/callback/github`
   - `https://your-app.vercel.app/api/auth/callback/google`
5. For production database use PostgreSQL (Railway/Neon) instead of SQLite

## Project Structure

```
verify-me/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── register/route.ts
│   │   └── 2fa/route.ts
│   ├── admin/page.tsx
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── page.tsx
├── lib/
│   ├── auth.ts
│   └── prisma.ts
├── prisma/
│   └── schema.prisma
├── types/
│   └── next-auth.d.ts
└── middleware.ts
```
