import { Session } from '../types';

interface UserWithPassword {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  passwordHash: string;
}

export const users = new Map<string, UserWithPassword>();
export const sessions = new Map<string, Session>();

// Pre-seeded test user
const testUserId = crypto.randomUUID();
users.set(testUserId, {
  id: testUserId,
  name: 'Test User',
  email: 'test@example.com',
  passwordHash: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', // sha256('password123')
  createdAt: new Date(),
});

export function findUserByEmail(email: string): UserWithPassword | undefined {
  for (const user of users.values()) {
    if (user.email === email) return user;
  }
  return undefined;
}

export function createUser(user: UserWithPassword): UserWithPassword {
  users.set(user.id, user);
  return user;
}

export function findUserById(userId: string): UserWithPassword | undefined {
  return users.get(userId);
}

export function findSessionById(sessionId: string): Session | undefined {
  return sessions.get(sessionId);
}

export function createSession(session: Session): Session {
  sessions.set(session.id, session);
  return session;
}

export function deleteSession(sessionId: string): void {
  sessions.delete(sessionId);
}
