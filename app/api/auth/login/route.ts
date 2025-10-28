import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';

import { users } from '@/lib/utils/data';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
    }

    const user = users.find((u) => u.email === email);

    if (!user || !user.passwordHash) {
      return NextResponse.json({ message: 'Invalid credentials.' }, { status: 401 });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
      return NextResponse.json({ message: 'Invalid credentials.' }, { status: 401 });
    }

    const { passwordHash, ...rest } = user;

    return NextResponse.json({ user: rest });
  } catch (error) {
    console.error('[LOGIN_ERROR]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
