import { randomUUID } from 'crypto';
import { cookies } from 'next/headers';

import type { Session } from '../types';
import {
  createSession as storeCreateSession,
  deleteSession as storeDeleteSession,
  findSessionById,
} from './store';

const SESSION_COOKIE_NAME = 'session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_MAX_AGE_SECONDS,
};

async function getCookieStore() {
  return cookies();
}

export async function createSession(userId: string): Promise<Session> {
  const cookieStore = await getCookieStore();
  const session: Session = {
    id: randomUUID(),
    userId,
    expiresAt: new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000),
  };

  storeCreateSession(session);

  cookieStore.set(SESSION_COOKIE_NAME, session.id, {
    ...sessionCookieOptions,
    expires: session.expiresAt,
  });

  return session;
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await getCookieStore();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

  if (sessionCookie?.value) {
    storeDeleteSession(sessionCookie.value);
  }

  cookieStore.set(SESSION_COOKIE_NAME, '', {
    ...sessionCookieOptions,
    maxAge: 0,
    expires: new Date(0),
  });
}

export async function getSessionFromCookie(): Promise<Session | null> {
  const cookieStore = await getCookieStore();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionId) {
    return null;
  }

  const session = findSessionById(sessionId);

  if (!session) {
    cookieStore.set(SESSION_COOKIE_NAME, '', {
      ...sessionCookieOptions,
      maxAge: 0,
      expires: new Date(0),
    });
    return null;
  }

  const isExpired = session.expiresAt.getTime() <= Date.now();

  if (isExpired) {
    storeDeleteSession(session.id);
    cookieStore.set(SESSION_COOKIE_NAME, '', {
      ...sessionCookieOptions,
      maxAge: 0,
      expires: new Date(0),
    });
    return null;
  }

  return session;
}
