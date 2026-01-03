
import { User } from "@/types/User";

// Use Next.js public env var for client-side code. Define `NEXT_PUBLIC_MAX_LIMIT`
// in your environment or `.env.local` if you want to override the default.
export const MAX_LIMIT = Number(process.env.NEXT_PUBLIC_MAX_LIMIT) || 100;

export async function fetchUsers(offset = 0, limit = MAX_LIMIT, letter?: string) {
   let url = `/api/users?offset=${offset}&limit=${limit}`;
   
   if (letter) url += `&letter=${letter}`;
   
   const response = await fetch(url);
   if (!response.ok) throw new Error("Failed to fetch users");
   
   const data = await response.json();

   return data.users as User[];
}