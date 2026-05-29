# PERN Stack Project

A modern, production-ready **PERN Stack** (PostgreSQL, Express, React, Node.js) application built with TypeScript, Drizzle ORM, and Zod validation.

## 🚀 Features

- **TypeScript** - Full type safety across frontend and backend
- **Drizzle ORM** - Type-safe database queries with excellent TypeScript support
- **Zod Validation** - End-to-end validation with shared schemas
- **Monorepo Structure** - pnpm workspaces for better dependency management
- **Vercel Ready** - Optimized for Vercel deployment
- **Multi-Environment** - Local (pgAdmin 4), Staging & Production (Neon DB)
- **Best Practices** - Security headers, CORS, error handling, structured logging

## 📦 Tech Stack

### Backend
- **Runtime**: Node.js + Express
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Validation**: Zod + drizzle-zod
- **Security**: Helmet, CORS
- **Logging**: Morgan

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Validation**: Zod
- **Routing**: React Router

### Infrastructure
- **Package Manager**: pnpm
- **Deployment**: Vercel
- **Local DB**: pgAdmin 4 + PostgreSQL
- **Cloud DB**: Neon (Serverless PostgreSQL)

## 🛠️ Quick Start

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL (local)
- pgAdmin 4

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd sample-pern-project

# Install dependencies
pnpm install

# Setup environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit backend/.env with your PostgreSQL credentials
# DATABASE_URL=postgresql://postgres:your_password@localhost:5432/pern_local
```

### Database Setup

```bash
# Create database in pgAdmin 4
# Database name: pern_local

# Generate and apply migrations
pnpm db:generate
pnpm db:migrate

# Or push schema directly (development)
pnpm db:push

# View database with Drizzle Studio
pnpm db:studio
```

### Development

```bash
# Run both frontend and backend
pnpm dev

# Or run separately
pnpm dev:frontend   # http://localhost:5173
pnpm dev:backend    # http://localhost:3001
```

## 📁 Project Structure

```
sample-pern-project/
├── backend/                    # Express.js API server
│   ├── src/
│   │   ├── db/                # Database configuration
│   │   │   ├── schema.ts      # Drizzle ORM schema
│   │   │   ├── index.ts       # Database connection
│   │   │   └── migrate.ts     # Migration runner
│   │   ├── routes/            # API route handlers
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Utility functions
│   │   └── index.ts           # Express app entry
│   ├── drizzle/               # Migration files
│   └── package.json
├── frontend/                   # React + Vite app
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── services/          # API service layer
│   │   ├── schemas/           # Zod validation schemas
│   │   └── App.tsx
│   └── package.json
├── SETUP.md                    # Detailed setup guide
├── vercel.json                 # Vercel deployment config
└── package.json                # Root workspace config
```

## 🗄️ Database Architecture

### Environment-Based Drivers

**Local Development:**
```typescript
// Uses 'pg' driver for local PostgreSQL
import { drizzle } from 'drizzle-orm/node-postgres';
```

**Staging/Production:**
```typescript
// Uses '@neondatabase/serverless' for Neon DB
import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
```

The app automatically switches drivers based on `NODE_ENV`.

## 🌍 Environment Variables

### Backend (backend/.env)
```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/pern_local
PORT=3001
CORS_ORIGIN=http://localhost:5173
```

### Frontend (frontend/.env)
```env
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=PERN Stack App
```

## 🚀 Deployment

### Vercel Deployment

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Set Environment Variables** in Vercel Dashboard
4. **Deploy**

See [SETUP.md](./SETUP.md) for detailed deployment instructions.

### Deployment Environments

| Environment | Database      | URL                           |
|-------------|---------------|-------------------------------|
| Local       | pgAdmin 4     | http://localhost:5173         |
| Staging     | Neon (branch) | Vercel Preview Deployment     |
| Production  | Neon (main)   | your-app.vercel.app           |

## 📝 Available Scripts

```bash
# Development
pnpm dev                    # Run both frontend and backend
pnpm dev:frontend          # Frontend only
pnpm dev:backend           # Backend only

# Database
pnpm db:generate           # Generate migrations
pnpm db:migrate            # Apply migrations
pnpm db:push               # Push schema (dev only)
pnpm db:studio             # Open Drizzle Studio

# Build
pnpm build                 # Build both projects
pnpm build:frontend        # Build frontend
pnpm build:backend         # Build backend

# Utilities
pnpm lint                  # Type check both projects
pnpm type-check            # TypeScript validation
pnpm clean                 # Remove build artifacts
```

## 🔐 Security Features

- **Helmet** - Security headers
- **CORS** - Configured for frontend origin
- **Zod Validation** - Input validation on all endpoints
- **Environment Validation** - Startup validation of required env vars
- **Error Handling** - Centralized error middleware
- **Type Safety** - TypeScript strict mode

## 🎯 API Endpoints

### Users API

```
GET    /api/users          # Get all users
GET    /api/users/:id      # Get user by ID
POST   /api/users          # Create user
PUT    /api/users/:id      # Update user
DELETE /api/users/:id      # Delete user
GET    /health             # Health check
GET    /api                # API info
```

### Example Request

```typescript
// Create user
const response = await fetch('http://localhost:3001/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    name: 'John Doe',
    password: 'securepassword'
  })
});
```

## 🧪 Best Practices Implemented

### Backend
✅ Centralized error handling  
✅ Request validation with Zod  
✅ CORS configuration  
✅ Security headers (Helmet)  
✅ Environment variable validation  
✅ Structured logging (Morgan)  
✅ Type-safe database queries  
✅ Connection pooling for production  

### Frontend
✅ TypeScript strict mode  
✅ API error interceptors  
✅ Environment-based API URLs  
✅ Component folder structure  
✅ Form validation with Zod  
✅ Tailwind CSS utility classes  

### Database
✅ Schema organization  
✅ Migration workflow  
✅ Type exports from schema  
✅ Indexes for performance  
✅ Drizzle-zod for schema validation  

## 📚 Documentation

- **[Setup Guide](./SETUP.md)** - Detailed setup and deployment instructions
- **[Drizzle ORM](https://orm.drizzle.team/docs/overview)** - Database ORM docs
- **[Vercel](https://vercel.com/docs)** - Deployment platform docs
- **[Neon DB](https://neon.tech/docs)** - Serverless PostgreSQL docs

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🆝 Support

For support, open an issue in the repository or contact the development team.

---

Built with ❤️ using PERN Stack + TypeScript + Drizzle ORM + Zod
