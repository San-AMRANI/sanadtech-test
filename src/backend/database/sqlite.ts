import Database from 'better-sqlite3';
import seedIfEmpty from '@/backend/database/seedUsers';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'src', 'backend', 'database', 'users.sqlite');
if (!fs.existsSync(dbPath)) fs.closeSync(fs.openSync(dbPath, 'w'));

export const db = new Database(dbPath);

// Database schema
db.exec(`
   CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE
   );
   
   CREATE INDEX IF NOT EXISTS idx_username 
   ON users(username);
`);

seedIfEmpty(db);