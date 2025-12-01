import type { Session } from '../types';
import { getSessionFromCookie } from '../lib/session';

export async function verifySession(): Promise<Session | null> {
  const session = await getSessionFromCookie();

  if (!session) {
    return null;
  }

  return session;
}
