import { NextRequest, NextResponse } from 'next/server';
import { UserController } from '@/backend/controllers/UserController';

const userController = new UserController();

export async function GET(request: NextRequest) {
   try {
      return userController.getUsers(request);
   } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
   }
}