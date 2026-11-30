import {
  sqliteTable,
  integer,
  text,
  check,
} from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import { settingsLanguages } from './settingsLanguages';

export const settings = sqliteTable(
  'settings',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    theme: text('theme'),
    languageId: integer('language_id').references(() => settingsLanguages.id),
    notifications: integer('notifications', { mode: 'boolean' }),
    goalAmount: integer('goal_amount'),
    goalInterval: text('goal_interval'),
  },
  (table) => [
    check('settings_id_check', sql`${table.id} = 1`),
  ]
);
