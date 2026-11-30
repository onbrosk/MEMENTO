import {
  pgTable,
  integer,
  text,
  boolean,
  check,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';
import { settingsLanguages } from './settingsLanguages';

export const settings = pgTable(
  'settings',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    theme: text('theme'),
    languageId: integer('language_id').references(() => settingsLanguages.id),
    notifications: boolean('notifications'),
    goalAmount: integer('goal_amount'),
    goalInterval: text('goal_interval'),
  },
  (table) => [
    check('settings_id_check', sql`${table.id} = 1`),
  ]
);