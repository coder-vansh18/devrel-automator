'use client'

import { createContext, useContext, useCallback, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

const TabsContext = createContext(null)

function useTabsContext(component) {
  const ctx = useContext(TabsContext)
  if (!ctx) {
    throw new Error(`${component} must be used within <Tabs>`)
  }
  return ctx
}

/**
 * @param {object} props
 * @param {string} props.defaultValue
 * @param {string} [props.value]
 * @param {(value: string) => void} [props.onValueChange]
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export function Tabs({ defaultValue, value, onValueChange, children, className }) {
  const [internal, setInternal] = useState(defaultValue)
  const isControlled = value !== undefined
  const activeTab = isControlled ? value : internal

  const setActiveTab = useCallback(
    (next) => {
      if (!isControlled) setInternal(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange]
  )

  const ctx = useMemo(
    () => ({ activeTab, setActiveTab }),
    [activeTab, setActiveTab]
  )

  return (
    <TabsContext.Provider value={ctx}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

/**
 * @param {object} props
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export function TabsList({ children, className }) {
  return <div className={cn('flex gap-2', className)}>{children}</div>
}

/**
 * @param {object} props
 * @param {string} props.value
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export function TabsTrigger({ value, children, className }) {
  const { activeTab, setActiveTab } = useTabsContext('TabsTrigger')
  const active = activeTab === value

  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      data-state={active ? 'active' : 'inactive'}
      onClick={() => setActiveTab(value)}
      className={cn(
        'px-4 py-2 rounded-lg transition',
        active ? 'bg-violet-600 text-white' : 'bg-white/5 text-gray-300',
        className
      )}
    >
      {children}
    </button>
  )
}

/**
 * @param {object} props
 * @param {string} props.value
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export function TabsContent({ value, children, className }) {
  const { activeTab } = useTabsContext('TabsContent')
  if (value !== activeTab) return null

  return (
    <div role="tabpanel" className={className}>
      {children}
    </div>
  )
}
