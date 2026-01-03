import { db } from '@/backend/database/sqlite';
import { User } from '@/backend/models/User';

export class UserRepository {
   findAllusers(offset: number, limit: number): User[] {
      /*
      @params:
         offset: number - number of records to skip
         limit: number - number of records to return
      @returns:
         User[] - array of User objects
      */

      let users: User[] = [];
      const stmt = db.prepare(`
         SELECT id, username
         FROM users
         ORDER BY username ASC
         LIMIT ? OFFSET ?
      `);
      users = stmt.all(limit, offset) as User[];
      return users;
   }

   findByLetter(letter: string, offset: number, limit: number): User[] {

      /*
      @params:
         letter: string - starting letter of username
         offset: number - number of records to skip
         limit: number - number of records to return
      @returns:
         User[] - array of User objects
      */

      let users: User[] = [];
      const stmt = db.prepare(`
         SELECT id, username
         FROM users WHERE UPPER(SUBSTR(username, 1, 1)) = ?
         ORDER BY username ASC
         LIMIT ? OFFSET ?
      `);
      
      users = stmt.all(letter.toUpperCase(), limit, offset) as User[];
      return users;
   }
}