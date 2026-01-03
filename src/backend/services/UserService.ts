import { UserRepository  } from "@/backend/repositories/UserRepository";

export class UserService {
   private userRepository: UserRepository;
   
   // (MAX_LIMIT keeps serverside stable and scalable)
   private MAX_LIMIT = process.env.MAX_LIMIT ? parseInt(process.env.MAX_LIMIT) : 100;

   constructor(){
      this.userRepository = new UserRepository();
   }

   async getUsersOptionalLetter(offset: number, limit: number, letter?: string){
      // Ensure limit does not exceed MAX_LIMIT to avoid memory overflow 
      const validLimit = Math.min(limit, this.MAX_LIMIT);
      
      if(letter) {
         console.log("Fetching users by letter:", letter);
         return this.userRepository.findByLetter(letter, offset, validLimit);
      }
      
      return this.userRepository.findAllusers(offset, validLimit);
   }
}