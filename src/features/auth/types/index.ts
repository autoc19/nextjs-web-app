export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

interface UserWithPassword extends User {
  passwordHash: string;
}

export interface Session {
  id: string;
  userId: string;
  expiresAt: Date;
}
