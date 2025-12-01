'use server';

import { redirect } from 'next/navigation';

import { deleteSession } from '../lib/session';

export async function logout(): Promise<void> {
  try {
    await deleteSession();
  } catch (error) {
    console.error('logout action failed', error);
    throw new Error('Failed to logout. Please try again.');
  }

  redirect('/');
}
