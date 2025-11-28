import { Pool } from '@neondatabase/serverless';
import 'dotenv/config';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function createTables() {
    const client = await pool.connect();

    try {
        console.log('🔄 Creating tables...');

        // Create User table
        await client.query(`
      CREATE TABLE IF NOT EXISTS "User" (
        "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "email" VARCHAR(255) NOT NULL UNIQUE,
        "password" VARCHAR(255) NOT NULL,
        "name" VARCHAR(255),
        "role" VARCHAR(50) NOT NULL DEFAULT 'USER',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        console.log('✅ User table created');

        // Create Symbol table
        await client.query(`
      CREATE TABLE IF NOT EXISTS "Symbol" (
        "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "ticker" VARCHAR(20) NOT NULL UNIQUE,
        "exchange" VARCHAR(50) NOT NULL,
        "companyName" VARCHAR(255),
        "sector" VARCHAR(100),
        "description" TEXT
      );
    `);
        console.log('✅ Symbol table created');

        // Create Quote table
        await client.query(`
      CREATE TABLE IF NOT EXISTS "Quote" (
        "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "symbolId" UUID NOT NULL REFERENCES "Symbol"("id"),
        "time" TIMESTAMP NOT NULL,
        "open" REAL NOT NULL,
        "high" REAL NOT NULL,
        "low" REAL NOT NULL,
        "close" REAL NOT NULL,
        "volume" REAL NOT NULL
      );
      
      CREATE INDEX IF NOT EXISTS "quote_symbol_time_idx" ON "Quote"("symbolId", "time");
    `);
        console.log('✅ Quote table created with index');

        // Create News table
        await client.query(`
      CREATE TABLE IF NOT EXISTS "News" (
        "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "symbolId" UUID NOT NULL REFERENCES "Symbol"("id"),
        "title" VARCHAR(500) NOT NULL,
        "publishedAt" TIMESTAMP NOT NULL,
        "summary" TEXT,
        "sentiment" VARCHAR(20)
      );
    `);
        console.log('✅ News table created');

        // Create Financial table
        await client.query(`
      CREATE TABLE IF NOT EXISTS "Financial" (
        "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "symbolId" UUID NOT NULL REFERENCES "Symbol"("id"),
        "year" INTEGER NOT NULL,
        "quarter" INTEGER NOT NULL,
        "revenue" REAL,
        "profit" REAL
      );
    `);
        console.log('✅ Financial table created');

        console.log('\n🎉 All tables created successfully!');

    } catch (error) {
        console.error('❌ Error creating tables:', error);
        throw error;
    } finally {
        client.release();
        await pool.end();
    }
}

createTables();
