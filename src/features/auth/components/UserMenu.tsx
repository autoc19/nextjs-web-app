'use client'

import { Button } from '@/components/ui/button'
import type { User } from '../types'
import { logout } from '../actions/logout'

interface UserMenuProps {
  user: User
}

export function UserMenu({ user }: UserMenuProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white/80 px-4 py-3 shadow-sm">
      <div className="flex flex-col text-left">
        <span className="text-sm font-medium text-slate-900">{user.name}</span>
        <span className="text-xs text-slate-600">{user.email}</span>
      </div>
      <form action={logout} className="ml-auto">
        <Button type="submit" variant="outline" size="sm">
          Sign out
        </Button>
      </form>
    </div>
  )
}
