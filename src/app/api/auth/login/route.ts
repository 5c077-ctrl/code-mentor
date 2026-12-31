import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { comparePasswords, encrypt } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
    }

    const cleanInput = email.trim();

    try {
      // Support login by email OR username (case-insensitive)
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            { email: { equals: cleanInput.toLowerCase() } },
            { username: { equals: cleanInput } },
          ],
        },
      });

      if (user) {
        const isMatch = await comparePasswords(password, user.passwordHash);
        if (isMatch) {
          // Update last login timestamp
          await prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
          }).catch(() => {});

          // Create session token
          const sessionToken = await encrypt({ userId: user.id, username: user.username });

          const response = NextResponse.json({
            user: {
              id: user.id,
              username: user.username,
              email: user.email,
              totalXp: user.totalXp,
              level: user.level,
              currentStreak: user.currentStreak,
            },
          });

          response.cookies.set('session', sessionToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60, // 1 week
            path: '/',
          });

          return response;
        }
      }
    } catch (dbError) {
      console.error('Database query failed in login:', dbError);
      return NextResponse.json(
        { error: 'Authentication service is temporarily unavailable. Please try again later.' },
        { status: 503 }
      );
    }

    // If DB was accessible but no match found, return invalid credentials
    return NextResponse.json(
      { error: 'Invalid email/username or password' },
      { status: 401 }
    );
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: error?.message || 'Login failed. Please try again.' },
      { status: 500 }
    );
  }
}
