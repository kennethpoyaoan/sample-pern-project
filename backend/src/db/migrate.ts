import { drizzle } from 'drizzle-orm/postgres-js';
import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import { migrate as migrateNeon } from 'drizzle-orm/neon-http/migrator';
import dotenv from 'dotenv';
import postgres from 'postgres';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production' || process.env.NODE_ENV === 'staging';

async function runMigration() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is not defined');
  }

  console.log('🚀 Running database migrations...');

  try {
    if (isProduction) {
      const sql = neon(databaseUrl);
      const db = drizzleNeon(sql);
      await migrateNeon(db, { migrationsFolder: './drizzle/migrations' });
      console.log('✅ Migrations completed (Neon)');
    } else {
      const client = postgres(databaseUrl);
      const db = drizzle(client);
      await migrate(db, { migrationsFolder: './drizzle/migrations' });
      console.log('✅ Migrations completed (PostgreSQL)');
    }
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
  
  process.exit(0);
}

runMigration();
