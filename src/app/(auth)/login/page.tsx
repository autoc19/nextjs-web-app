import type { Metadata } from 'next'

import { LoginForm } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Access your dashboard by signing in with your email and password.',
}

export default function LoginPage() {
  return <LoginForm />
}
