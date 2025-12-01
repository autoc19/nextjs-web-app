'use client'

import { cn } from '@/lib/utils'
import { type InputHTMLAttributes, type Ref, useId } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Label text displayed above the input */
  label?: string
  /** Error message displayed below the input */
  error?: string
  /** Optional ref for the input element */
  ref?: Ref<HTMLInputElement>
}

export function Input({
  className,
  label,
  error,
  id,
  disabled,
  ref,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id || generatedId
  const errorId = error ? `${inputId}-error` : undefined

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            'block text-sm font-medium mb-1.5',
            disabled ? 'text-slate-400' : 'text-slate-700'
          )}
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        className={cn(
          // Base styles
          'block w-full rounded-md px-3 py-2 text-sm',
          'border transition-colors duration-150',
          'placeholder:text-slate-400',
          'focus:outline-none focus:ring-2 focus:ring-offset-0',
          // Default state
          !error && !disabled && [
            'border-slate-300 text-slate-900',
            'hover:border-slate-400',
            'focus:border-blue-500 focus:ring-blue-500',
          ],
          // Error state
          error && !disabled && [
            'border-red-500 text-slate-900',
            'focus:border-red-500 focus:ring-red-500',
          ],
          // Disabled state
          disabled && [
            'border-slate-200 bg-slate-50 text-slate-400',
            'cursor-not-allowed',
          ],
          className
        )}
        {...props}
      />
      {error && (
        <p
          id={errorId}
          className="mt-1.5 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}
