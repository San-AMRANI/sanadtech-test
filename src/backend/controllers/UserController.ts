import { NextResponse, NextRequest } from 'next/server';
import { UserService } from '@/backend/services/UserService';

export class UserController {
   private userService: UserService;

   constructor(){
      this.userService = new UserService();
   }

   async getUsers(request: NextRequest) {
      const { searchParams } = new URL(request.url);

      const letter = searchParams.get('letter') || undefined;
      const offset = parseInt(searchParams.get('offset') ?? '0');
      const limit = parseInt(searchParams.get('limit') ?? '100');

      const users = await this.userService.getUsersOptionalLetter(offset, limit, letter);

      return NextResponse.json({ users });
   }
}