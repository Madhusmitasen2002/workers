'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface SelectOption {
  value: string
  label: string
}

interface AuthSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  id: string
  label: string
  options: readonly SelectOption[]
  placeholder?: string
  error?: string
  ref?: React.Ref<HTMLSelectElement>
}

/** Theme-aligned select field compatible with React Hook Form registration. */
export function AuthSelect({
  id,
  label,
  options,
  placeholder = 'Select an option',
  error,
  className,
  ref,
  ...props
}: AuthSelectProps) {
  const errorId = `${id}-error`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-foreground mb-1.5">
        {label}
      </label>
      <select
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full px-3.5 py-2.5 rounded-lg border bg-background text-foreground text-sm outline-none transition-all',
          error
            ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
            : 'border-input focus:border-ring focus:ring-3 focus:ring-ring/20',
          className
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-destructive font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
