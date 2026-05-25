import {
    pgTable,
    timestamp,
    serial,
    text
} from 'drizzle-orm/pg-core'
import { user } from './auth-schema';


export const games = pgTable(
    'games',
    {
        id: serial('id').primaryKey(),
        title: text('title').notNull(),
        alias: text('alias'),
        developer: text('developer'),
        releaseDate: timestamp('release_date'),
        coverUrl: text('cover_url'),
        description: text('description'),
        createdAt: timestamp('created_at').defaultNow().notNull(),
    }
)

export const comments = pgTable('comments', {
    id: serial('id').primaryKey(),
    gameId: serial('game_id').references(() => games.id, { onDelete: 'cascade' }).notNull(),
    userId: text('user_id').references(() => user.id, { onDelete: 'cascade' }).notNull(),
    content: text('content').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
