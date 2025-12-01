'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { register } from '../actions/register'

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(register, null)

  const nameError = state?.fieldErrors?.name?.[0]
  const emailError = state?.fieldErrors?.email?.[0]
  const passwordError = state?.fieldErrors?.password?.[0]
  const confirmPasswordError = state?.fieldErrors?.confirmPassword?.[0]

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h1 className="text-2xl font-semibold text-slate-900">Create your account</h1>
        <p className="text-sm text-slate-600">
          Set up your credentials to access the dashboard.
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
            type="text"
            name="name"
            label="Full name"
            autoComplete="name"
            required
            error={nameError}
            disabled={isPending}
          />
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
            autoComplete="new-password"
            required
            error={passwordError}
            disabled={isPending}
          />
          <Input
            type="password"
            name="confirmPassword"
            label="Confirm password"
            autoComplete="new-password"
            required
            error={confirmPasswordError}
            disabled={isPending}
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" isLoading={isPending} disabled={isPending}>
            {isPending ? 'Registering…' : 'Create account'}
          </Button>
          <p className="text-sm text-slate-600">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-blue-600 hover:underline">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
