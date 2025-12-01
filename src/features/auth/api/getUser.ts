import type { User } from '../types';
import { getSessionFromCookie } from '../lib/session';
import { findUserById } from '../lib/store';

export async function getUser(): Promise<User | null> {
  const session = await getSessionFromCookie();

  if (!session) {
    return null;
  }

  const user = findUserById(session.userId);

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  } satisfies User;
}
