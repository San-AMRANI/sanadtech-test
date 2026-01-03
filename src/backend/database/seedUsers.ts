import Database from "better-sqlite3";
import { faker } from '@faker-js/faker';

export default function seedIfEmpty(db: Database.Database) {
   const row = db.prepare('SELECT COUNT(*) AS cnt FROM users').get() as { cnt: number };
   if (row.cnt === 0) {
      const insert = db.prepare('INSERT OR IGNORE INTO users(username) VALUES (?)');

      const TOTAL_USERS = 100000; // change to 1_000_000+ if needed
      const BATCH_SIZE = 1000; // batch inserts for speed

      console.log(`Seeding ${TOTAL_USERS} users...`);

      db.transaction(() => {
         console.log('Seeding the database with please wait...');
         for (let i = 0; i < TOTAL_USERS; i++) {
            insert.run(faker.person.firstName() + " " + faker.person.lastName());
            if (i % BATCH_SIZE === 0) {
               console.log(`Inserted ${i} users`);
            }
         }
      })();

      console.log('Seeding complete!');
      console.log('100_000 users inserted to the database.');
   }
}