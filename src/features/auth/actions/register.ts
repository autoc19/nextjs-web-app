'use server';

import { randomUUID } from 'crypto';
import { redirect } from 'next/navigation';

import { registerSchema } from '../schemas/registerSchema';
import { hashPassword } from '../lib/password';
import { createSession } from '../lib/session';
import { createUser, findUserByEmail } from '../lib/store';

export type RegisterFieldErrors = {
  name?: string[];
  email?: string[];
  password?: string[];
  confirmPassword?: string[];
};

export type RegisterState = {
  error?: string;
  fieldErrors?: RegisterFieldErrors;
} | null;

function normalizeFieldErrors(fieldErrors: Record<string, string[]>) {
  const normalized: RegisterFieldErrors = {};

  for (const key of Object.keys(fieldErrors)) {
    const typedKey = key as keyof RegisterFieldErrors;
    const errors = fieldErrors[key];

    if (errors && errors.length > 0) {
      normalized[typedKey] = errors;
    }
  }

  return normalized;
}

export async function register(
  prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const parsedResult = registerSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  });

  if (!parsedResult.success) {
    const { fieldErrors, formErrors } = parsedResult.error.flatten();
    const normalizedErrors = normalizeFieldErrors(fieldErrors);

    if (formErrors.length > 0) {
      normalizedErrors.confirmPassword = [
        ...(normalizedErrors.confirmPassword ?? []),
        ...formErrors,
      ];
    }

    return {
      fieldErrors: normalizedErrors,
    };
  }

  const { name, email, password } = parsedResult.data;

  if (findUserByEmail(email)) {
    const message = 'This email is already in use';

    return {
      error: message,
      fieldErrors: {
        email: [message],
      },
    };
  }

  try {
    const passwordHash = await hashPassword(password);
    const userId = randomUUID();

    type NewUser = Parameters<typeof createUser>[0];
    const newUser: NewUser = {
      id: userId,
      name,
      email,
      passwordHash,
      createdAt: new Date(),
    };

    createUser(newUser);
    await createSession(userId);

    redirect('/dashboard');
  } catch (error) {
    console.error('register action failed', error);
    return {
      error: 'An error occurred. Please try again later.',
    };
  }

  return null;
}
