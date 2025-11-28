import { pgTable, uuid, varchar, text, timestamp, real, integer, index } from 'drizzle-orm/pg-core';

// 1. User & Auth
export const users = pgTable('User', {
    id: uuid('id').defaultRandom().primaryKey(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    name: varchar('name', { length: 255 }),
    role: varchar('role', { length: 50 }).notNull().default('USER'),
    createdAt: timestamp('createdAt').notNull().defaultNow(),
});

// 2. Dữ liệu Chứng khoán Cơ bản
export const symbols = pgTable('Symbol', {
    id: uuid('id').defaultRandom().primaryKey(),
    ticker: varchar('ticker', { length: 20 }).notNull().unique(),
    exchange: varchar('exchange', { length: 50 }).notNull(),
    companyName: varchar('companyName', { length: 255 }),
    sector: varchar('sector', { length: 100 }),
    description: text('description'),
});

// 3. Dữ liệu Giá (Nến Nhật)
export const quotes = pgTable('Quote', {
    id: uuid('id').defaultRandom().primaryKey(),
    symbolId: uuid('symbolId').notNull().references(() => symbols.id),
    time: timestamp('time').notNull(),
    open: real('open').notNull(),
    high: real('high').notNull(),
    low: real('low').notNull(),
    close: real('close').notNull(),
    volume: real('volume').notNull(),
}, (table) => ({
    symbolTimeIdx: index('quote_symbol_time_idx').on(table.symbolId, table.time),
}));

// 4. Tin tức & AI Phân tích
export const news = pgTable('News', {
    id: uuid('id').defaultRandom().primaryKey(),
    symbolId: uuid('symbolId').notNull().references(() => symbols.id),
    title: varchar('title', { length: 500 }).notNull(),
    publishedAt: timestamp('publishedAt').notNull(),
    summary: text('summary'),
    sentiment: varchar('sentiment', { length: 20 }),
});

// 5. Báo cáo tài chính
export const financials = pgTable('Financial', {
    id: uuid('id').defaultRandom().primaryKey(),
    symbolId: uuid('symbolId').notNull().references(() => symbols.id),
    year: integer('year').notNull(),
    quarter: integer('quarter').notNull(),
    revenue: real('revenue'),
    profit: real('profit'),
});
