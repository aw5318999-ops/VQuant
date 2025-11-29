import { db, users, symbols, quotes } from './index';
import { eq } from 'drizzle-orm';
import 'dotenv/config';

/**
 * Example: CRUD Operations với Drizzle ORM
 * Chạy: npx tsx src/db/example-usage.ts
 */

async function exampleUsage() {
    try {
        console.log('📚 Drizzle ORM Usage Examples\n');

        // 1. INSERT - Thêm Symbol mới
        console.log('1️⃣ INSERT: Adding new symbol...');
        const [newSymbol] = await db.insert(symbols).values({
            ticker: 'VCB',
            exchange: 'HOSE',
            companyName: 'Ngân hàng TMCP Ngoại thương Việt Nam',
            sector: 'Banking',
            description: 'Vietcombank - Largest commercial bank in Vietnam',
        }).returning();
        console.log('✅ Symbol created:', newSymbol.ticker);

        // 2. SELECT - Query tất cả symbols
        console.log('\n2️⃣ SELECT: Querying all symbols...');
        const allSymbols = await db.select().from(symbols);
        console.log(`✅ Found ${allSymbols.length} symbols`);

        // 3. SELECT với WHERE - Tìm symbol cụ thể
        console.log('\n3️⃣ SELECT with WHERE: Finding VCB...');
        const vcb = await db.select().from(symbols).where(eq(symbols.ticker, 'VCB'));
        console.log('✅ Found:', vcb[0]?.companyName);

        // 4. INSERT Quote data
        console.log('\n4️⃣ INSERT: Adding quote data...');
        if (vcb[0]) {
            await db.insert(quotes).values({
                symbolId: vcb[0].id,
                time: new Date(),
                open: 95.5,
                high: 96.0,
                low: 95.0,
                close: 95.8,
                volume: 1000000,
            });
            console.log('✅ Quote data added');
        }

        // 5. UPDATE - Cập nhật symbol
        console.log('\n5️⃣ UPDATE: Updating symbol description...');
        await db.update(symbols)
            .set({ description: 'Vietcombank - Leading commercial bank' })
            .where(eq(symbols.ticker, 'VCB'));
        console.log('✅ Symbol updated');

        // 6. DELETE - Xóa data (cleanup)
        console.log('\n6️⃣ DELETE: Cleaning up test data...');
        await db.delete(quotes).where(eq(quotes.symbolId, vcb[0].id));
        await db.delete(symbols).where(eq(symbols.ticker, 'VCB'));
        console.log('✅ Test data cleaned up');

        console.log('\n🎉 All examples completed successfully!');

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        process.exit(0);
    }
}

exampleUsage();
