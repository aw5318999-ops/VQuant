import { db, users, symbols } from './index';
import 'dotenv/config';

async function testConnection() {
    try {
        console.log('🔄 Testing database connection...\n');

        // Test 1: Simple query
        console.log('Test 1: Querying users table...');
        const allUsers = await db.select().from(users);
        console.log(`✅ Users table accessible (${allUsers.length} records)\n`);

        // Test 2: Query symbols
        console.log('Test 2: Querying symbols table...');
        const allSymbols = await db.select().from(symbols);
        console.log(`✅ Symbols table accessible (${allSymbols.length} records)\n`);

        console.log('🎉 Database connection successful!');
        console.log('📊 All tables are ready to use.');

    } catch (error) {
        console.error('❌ Database connection failed:', error);
        throw error;
    } finally {
        process.exit(0);
    }
}

testConnection();
