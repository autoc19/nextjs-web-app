'use client'

import { cn } from '@/lib/utils'
import { type HTMLAttributes, type Ref } from 'react'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional ref for the card element */
  ref?: Ref<HTMLDivElement>
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional ref for the header element */
  ref?: Ref<HTMLDivElement>
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional ref for the content element */
  ref?: Ref<HTMLDivElement>
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional ref for the footer element */
  ref?: Ref<HTMLDivElement>
}

export function Card({ className, ref, ...props }: CardProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-lg border border-slate-200 bg-white shadow-sm',
        'text-slate-900',
        className
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ref, ...props }: CardHeaderProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-1.5 border-b border-slate-100 px-6 py-4',
        className
      )}
      {...props}
    />
  )
}

export function CardContent({ className, ref, ...props }: CardContentProps) {
  return (
    <div
      ref={ref}
      className={cn('px-6 py-4 text-slate-600', className)}
      {...props}
    />
  )
}

export function CardFooter({ className, ref, ...props }: CardFooterProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-between gap-4 border-t border-slate-100 px-6 py-4',
        className
      )}
      {...props}
    />
  )
}
