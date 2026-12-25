import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { config } from '../config.js';

fs.mkdirSync(path.dirname(config.databasePath), { recursive: true });
export const db = new Database(config.databasePath);
db.pragma('foreign_keys = ON');
db.exec(fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
