# PERN Stack Project - Setup & Deployment Guide

## Table of Contents
- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Database Setup (pgAdmin 4)](#database-setup-pgadmin-4)
- [Neon DB Setup (Staging & Production)](#neon-db-setup-staging--production)
- [Development Workflow](#development-workflow)
- [Vercel Deployment](#vercel-deployment)
- [Database Migrations](#database-migrations)
- [Project Structure](#project-structure)

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL (local installation)
- pgAdmin 4
- Vercel CLI (optional, for deployment)
- Neon DB account (for staging/production)

## Local Development Setup

### 1. Clone and Install Dependencies

```bash
# Navigate to project root
cd sample-pern-project

# Install dependencies
pnpm install
```

### 2. Setup Environment Variables

**Backend (.env):**
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/pern_local
PORT=3001
CORS_ORIGIN=http://localhost:5173
```

**Frontend (.env):**
```bash
cp frontend/.env.example frontend/.env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=PERN Stack App
```

### 3. Run Development Servers

```bash
# Run both frontend and backend
pnpm dev

# Or run separately
pnpm dev:frontend   # Frontend only (http://localhost:5173)
pnpm dev:backend    # Backend only (http://localhost:3001)
```

## Database Setup (pgAdmin 4)

### 1. Create Local Database

1. Open pgAdmin 4
2. Connect to your local PostgreSQL server
3. Right-click on "Databases" → "Create" → "Database"
4. Database name: `pern_local`
5. Owner: `postgres` (or your username)
6. Click "Save"

### 2. Get Connection String

Your connection string will be:
```
postgresql://postgres:your_password@localhost:5432/pern_local
```

- **Username**: postgres (or your PostgreSQL username)
- **Password**: your PostgreSQL password
- **Host**: localhost
- **Port**: 5432 (default)
- **Database**: pern_local

### 3. Run Migrations

```bash
# Generate migration files from schema
pnpm db:generate

# Apply migrations to local database
pnpm db:migrate

# Or use drizzle-kit push (faster for development)
pnpm db:push
```

### 4. View Database with Drizzle Studio

```bash
pnpm db:studio
```

This opens a web interface to view and edit your database.

## Neon DB Setup (Staging & Production)

### 1. Create Neon Account

1. Go to [neon.tech](https://neon.tech)
2. Sign up for a free account
3. Create a new project

### 2. Create Database Branches

Neon supports branching like Git:

1. **Main Branch** (Production)
   - Created by default
   - Connection string: `postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/dbname`

2. **Staging Branch**
   - Go to "Settings" → "Branches"
   - Click "New Branch"
   - Name: `staging`
   - This creates an isolated database copy

### 3. Get Connection Strings

**Production:**
```
DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
```

**Staging:**
```
DATABASE_URL=postgresql://user:password@ep-yyy.us-east-2.aws.neon.tech/dbname-staging?sslmode=require
```

> **Important**: Add `?sslmode=require` to enable SSL for production connections

## Development Workflow

### 1. Database Schema Changes

```bash
# 1. Modify backend/src/db/schema.ts

# 2. Generate migration
pnpm db:generate

# 3. Apply to local database
pnpm db:migrate

# 4. Test locally
pnpm dev
```

### 2. Frontend Development

```bash
# Start frontend with hot reload
pnpm dev:frontend

# Type checking
pnpm --filter frontend type-check

# Build for production
pnpm --filter frontend build
```

### 3. Backend Development

```bash
# Start backend with hot reload
pnpm dev:backend

# Type checking
pnpm --filter backend type-check

# Build for production
pnpm --filter backend build
```

## Vercel Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

#### 1. Connect GitHub Repository

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository

#### 2. Configure Project Settings

**Frontend Project:**
- **Root Directory**: `frontend`
- **Build Command**: `pnpm build`
- **Output Directory**: `dist`
- **Install Command**: `cd .. && pnpm install`

**Backend Project:**
- Create a separate Vercel project for the API
- **Root Directory**: `backend`
- **Build Command**: `pnpm build`
- **Output Directory**: `dist`

#### 3. Set Environment Variables

In Vercel Dashboard → Settings → Environment Variables:

**For Frontend:**
```
VITE_API_URL=https://your-backend-api.vercel.app
VITE_APP_NAME=PERN Stack App
```

**For Backend:**
```
NODE_ENV=production
DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy frontend
cd frontend
vercel --prod

# Deploy backend
cd backend
vercel --prod
```

### Deployment Environments

| Environment | Database      | Frontend URL                  | Backend URL                   |
|-------------|---------------|-------------------------------|-------------------------------|
| Local       | pgAdmin 4     | http://localhost:5173         | http://localhost:3001         |
| Staging     | Neon (staging)| Preview deployment            | Preview deployment            |
| Production  | Neon (main)   | your-app.vercel.app           | your-api.vercel.app           |

## Database Migrations

### Migration Commands

```bash
# Generate migration from schema changes
pnpm db:generate

# Apply migrations
pnpm db:migrate

# Push schema directly (development only)
pnpm db:push

# Open Drizzle Studio
pnpm db:studio
```

### Migration Workflow

1. **Modify Schema**: Edit `backend/src/db/schema.ts`
2. **Generate Migration**: `pnpm db:generate`
3. **Review Migration**: Check `backend/drizzle/migrations/`
4. **Apply Locally**: `pnpm db:migrate`
5. **Test**: Run your app and verify changes
6. **Deploy**: Migrations run automatically on deployment

### Production Migrations

For Neon DB in production:

```bash
# Set NODE_ENV to production
export NODE_ENV=production

# Run migrations
cd backend
pnpm db:migrate
```

Or add a post-deploy script in Vercel.

## Project Structure

```
sample-pern-project/
├── backend/                    # Express.js API
│   ├── src/
│   │   ├── db/                # Database configuration
│   │   │   ├── schema.ts      # Drizzle schema
│   │   │   ├── index.ts       # DB connection
│   │   │   └── migrate.ts     # Migration runner
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Utilities
│   │   └── index.ts           # Entry point
│   ├── drizzle/               # Migration files
│   ├── .env.example
│   └── package.json
├── frontend/                   # React + Vite
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── services/          # API services
│   │   ├── schemas/           # Zod validation
│   │   └── App.tsx
│   ├── .env.example
│   └── package.json
├── .env.example               # Root env template
├── vercel.json                # Vercel config
└── package.json               # Root package
```

## Troubleshooting

### Database Connection Issues

**Local PostgreSQL:**
- Ensure PostgreSQL is running
- Check pgAdmin 4 connection settings
- Verify DATABASE_URL format

**Neon DB:**
- Ensure SSL mode is enabled (`?sslmode=require`)
- Check branch name in connection string
- Verify network access

### CORS Errors

Update `CORS_ORIGIN` in backend `.env`:
```env
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Port Already in Use

Change PORT in backend `.env`:
```env
PORT=3002
```

Update frontend proxy in `frontend/vite.config.ts`:
```typescript
proxy: {
  '/api': {
    target: 'http://localhost:3002',
    // ...
  }
}
```

## Best Practices

1. **Never commit .env files** - Use .env.example as template
2. **Use different databases** for local, staging, and production
3. **Run migrations carefully** in production
4. **Enable SSL** for all production database connections
5. **Use environment variables** for all configuration
6. **Validate all inputs** with Zod
7. **Type everything** with TypeScript strict mode
8. **Test locally** before deploying

## Resources

- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Vercel Docs](https://vercel.com/docs)
- [Neon DB Docs](https://neon.tech/docs)
- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
