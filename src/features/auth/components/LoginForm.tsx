'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { login } from '../actions/login'

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, null)

  const emailError = state?.fieldErrors?.email?.[0]
  const passwordError = state?.fieldErrors?.password?.[0]

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h1 className="text-2xl font-semibold text-slate-900">Sign in</h1>
        <p className="text-sm text-slate-600">
          Access your dashboard using your email and password.
        </p>
      </CardHeader>
      <form action={formAction} noValidate>
        <CardContent className="space-y-4">
          {state?.error && (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {state.error}
            </div>
          )}
          <Input
            type="email"
            name="email"
            label="Email"
            autoComplete="email"
            required
            error={emailError}
            disabled={isPending}
          />
          <Input
            type="password"
            name="password"
            label="Password"
            autoComplete="current-password"
            required
            error={passwordError}
            disabled={isPending}
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" isLoading={isPending} disabled={isPending}>
            {isPending ? 'Signing in…' : 'Sign in'}
          </Button>
          <p className="text-sm text-slate-600">
            New here?{' '}
            <Link href="/register" className="font-medium text-blue-600 hover:underline">
              Create an account
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
