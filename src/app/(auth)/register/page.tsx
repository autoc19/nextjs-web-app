import type { Metadata } from 'next'

import { RegisterForm } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Register',
  description: 'Create your account to access personalized dashboard insights.',
}

export default function RegisterPage() {
  return <RegisterForm />
}
