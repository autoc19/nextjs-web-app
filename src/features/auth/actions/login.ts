'use server';

import { redirect } from 'next/navigation';

import { loginSchema } from '../schemas/loginSchema';
import { verifyPassword } from '../lib/password';
import { createSession } from '../lib/session';
import { findUserByEmail } from '../lib/store';

export type LoginFieldErrors = {
  email?: string[];
  password?: string[];
};

export type LoginState = {
  error?: string;
  fieldErrors?: LoginFieldErrors;
} | null;

function normalizeFieldErrors(fieldErrors: Record<string, string[]>) {
  const normalized: LoginFieldErrors = {};

  for (const key of Object.keys(fieldErrors)) {
    const typedKey = key as keyof LoginFieldErrors;
    const errors = fieldErrors[key];

    if (errors && errors.length > 0) {
      normalized[typedKey] = errors;
    }
  }

  return normalized;
}

const INVALID_CREDENTIALS_MESSAGE = 'Email or password is incorrect';

export async function login(
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsedResult = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!parsedResult.success) {
    const { fieldErrors } = parsedResult.error.flatten();

    return {
      fieldErrors: normalizeFieldErrors(fieldErrors),
    };
  }

  const { email, password } = parsedResult.data;
  const user = findUserByEmail(email);

  if (!user) {
    return {
      error: INVALID_CREDENTIALS_MESSAGE,
    };
  }

  try {
    const isValidPassword = await verifyPassword(password, user.passwordHash);

    if (!isValidPassword) {
      return {
        error: INVALID_CREDENTIALS_MESSAGE,
      };
    }

    await createSession(user.id);
    redirect('/dashboard');
  } catch (error) {
    console.error('login action failed', error);
    return {
      error: 'An error occurred. Please try again later.',
    };
  }

  return null;
}
