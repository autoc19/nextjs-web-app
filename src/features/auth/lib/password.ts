import { createHash, timingSafeEqual } from 'crypto';

const HASH_ALGORITHM = 'sha256';

// TODO: Replace with bcrypt-based hashing in production for stronger security.
export async function hashPassword(password: string): Promise<string> {
  return createHash(HASH_ALGORITHM).update(password).digest('hex');
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const hashedPassword = await hashPassword(password);
  const hashedBuffer = Buffer.from(hashedPassword, 'hex');
  const storedBuffer = Buffer.from(hash, 'hex');

  if (hashedBuffer.length !== storedBuffer.length) {
    return false;
  }

  try {
    return timingSafeEqual(hashedBuffer, storedBuffer);
  } catch {
    return false;
  }
}
