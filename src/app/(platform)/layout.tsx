import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'

import { getUser, UserMenu } from '@/features/auth'

interface PlatformLayoutProps {
  children: ReactNode
}

export default async function PlatformLayout({ children }: PlatformLayoutProps) {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div>
            <span className="text-lg font-semibold text-slate-900">Auth Platform</span>
            <p className="text-sm text-slate-600">Secure dashboard</p>
          </div>
          <UserMenu user={user} />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">
        {children}
      </main>
    </div>
  )
}
