'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'
import { INDIAN_STATES } from '@/lib/validators/auth'
import { cn } from '@/lib/utils'

interface StateComboboxProps {
  id?: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
}

/** Searchable state & union territory selector covering all 36 Indian states and UTs. */
export function StateCombobox({
  id = 'state',
  value,
  onChange,
  error,
  placeholder = 'Select state',
}: StateComboboxProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return INDIAN_STATES
    return INDIAN_STATES.filter((st) => st.toLowerCase().includes(q))
  }, [query])

  const closeDropdown = () => {
    setOpen(false)
    setQuery('')
  }

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        closeDropdown()
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => {
          if (open) {
            closeDropdown()
          } else {
            setOpen(true)
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'flex w-full items-center justify-between rounded-xl border bg-white px-3 py-2.5 text-left text-xs sm:text-sm outline-none transition-all',
          value ? 'text-foreground' : 'text-muted-foreground/70',
          error
            ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
            : 'border-input focus:border-ring focus:ring-3 focus:ring-ring/15'
        )}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 text-muted-foreground transition-transform',
            open && 'rotate-180'
          )}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 bottom-full z-50 mb-1.5 overflow-hidden rounded-xl border border-border bg-background shadow-lg">
          <div className="flex items-center gap-2 border-b border-border px-2.5 py-2">
            <Search className="size-3.5 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') closeDropdown()
                if (e.key === 'Enter' && filtered.length > 0) {
                  e.preventDefault()
                  onChange(filtered[0])
                  closeDropdown()
                }
              }}
              placeholder="Search state or UT..."
              className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground/60 outline-none"
            />
          </div>

          <ul role="listbox" className="max-h-48 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-xs text-muted-foreground">No matching state</li>
            ) : (
              filtered.map((st) => {
                const isSelected = value === st
                return (
                  <li key={st}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(st)
                        closeDropdown()
                      }}
                      className={cn(
                        'flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors',
                        isSelected
                          ? 'bg-secondary font-semibold text-primary'
                          : 'text-foreground hover:bg-muted'
                      )}
                    >
                      <span className="truncate">{st}</span>
                      {isSelected && <Check className="size-3.5 shrink-0 text-primary" />}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
