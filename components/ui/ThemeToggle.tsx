'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  isLight?: boolean
}

export default function ThemeToggle({ isLight = true }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
      className={cn(
        'w-9 h-9 flex items-center justify-center transition-all duration-200 focus-ring',
        isLight
          ? 'text-grafite dark:text-offwhite hover:text-vinho dark:hover:text-dourado'
          : 'text-white/80 hover:text-white'
      )}
    >
      {mounted ? (
        theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />
      ) : (
        <span className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  )
}
