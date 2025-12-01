import type { Metadata } from 'next'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { getUser } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Personalized overview of your account and recent activity.',
}

export default async function DashboardPage() {
  const user = await getUser()

  if (!user) {
    return null
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
          Dashboard
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Welcome back, {user.name}!
        </h1>
        <p className="text-base text-slate-600">
          Here’s a quick summary of your account details.
        </p>
      </header>

      <Card className="max-w-2xl">
        <CardHeader>
          <div>
            <p className="text-sm uppercase tracking-wide text-slate-500">Signed in as</p>
            <p className="text-lg font-medium text-slate-900">{user.name}</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-600">
          <div>
            <p className="text-sm uppercase tracking-wide text-slate-500">Email</p>
            <p className="text-base text-slate-900">{user.email}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wide text-slate-500">Status</p>
            <p className="text-base text-slate-900">Active session</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
