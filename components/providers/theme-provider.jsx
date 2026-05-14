'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'

/** @param {import('react').ComponentPropsWithoutRef<typeof NextThemesProvider>} props */
export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
