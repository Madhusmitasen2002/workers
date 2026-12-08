'use client'

import React from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AuthInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string
  label: string
  error?: string
  /** Optional element rendered on the right side of the label row (e.g. "Forgot password?"). */
  labelRight?: React.ReactNode
  /** Optional password visibility toggle; when provided, renders an Eye/EyeOff button inside the input. */
  passwordToggle?: {
    visible: boolean
    onToggle: () => void
  }
  ref?: React.Ref<HTMLInputElement>
}

/** Theme-aligned form field compatible with React Hook Form registration. */
export function AuthInput({
  id,
  label,
  type = 'text',
  error,
  labelRight,
  passwordToggle,
  className,
  ref,
  ...props
}: AuthInputProps) {
  const inputType = passwordToggle ? (passwordToggle.visible ? 'text' : 'password') : type
  const errorId = `${id}-error`

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label htmlFor={id} className="block text-sm font-semibold text-foreground">
          {label}
        </label>
        {labelRight}
      </div>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={inputType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'w-full px-3.5 py-2.5 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground/60 text-sm outline-none transition-all',
            passwordToggle && 'pr-11',
            error
              ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
              : 'border-input focus:border-ring focus:ring-3 focus:ring-ring/20',
            className
          )}
          {...props}
        />
        {passwordToggle && (
          <button
            type="button"
            onClick={passwordToggle.onToggle}
            aria-label={passwordToggle.visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1"
          >
            {passwordToggle.visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-destructive font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
