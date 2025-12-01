import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { getUser } from '@/features/auth';

interface AuthLayoutProps {
  children: ReactNode;
}

export default async function AuthLayout({ children }: AuthLayoutProps) {
  const user = await getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16">
      <main className="w-full max-w-md">
        {children}
      </main>
    </div>
  );
}
