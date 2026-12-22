'use client'

import React from 'react'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp'

interface OtpInputProps {
  id?: string
  label?: string
  value: string
  onChange: (value: string) => void
  onComplete?: (value: string) => void
  disabled?: boolean
  error?: string
}

/** 6-digit segmented OTP input (3 + 3 with separator) styled with Kaam Pay Workspace theme tokens. */
export function OtpInput({
  id = 'otp',
  label,
  value,
  onChange,
  onComplete,
  disabled = false,
  error,
}: OtpInputProps) {
  const errorId = `${id}-error`

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <InputOTP
        id={id}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={onChange}
        onComplete={onComplete}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid={Boolean(error)} />
          <InputOTPSlot index={1} aria-invalid={Boolean(error)} />
          <InputOTPSlot index={2} aria-invalid={Boolean(error)} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} aria-invalid={Boolean(error)} />
          <InputOTPSlot index={4} aria-invalid={Boolean(error)} />
          <InputOTPSlot index={5} aria-invalid={Boolean(error)} />
        </InputOTPGroup>
      </InputOTP>
      {error && (
        <p id={errorId} className="text-xs text-destructive font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
