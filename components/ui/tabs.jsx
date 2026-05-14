'use client'

import { useState } from 'react'

export function Tabs({ defaultValue, children, className = "" }) {
  const [activeTab, setActiveTab] = useState(defaultValue)

  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child) =>
            child?.type?.name === 'TabsList'
              ? {
                  ...child,
                  props: {
                    ...child.props,
                    activeTab,
                    setActiveTab,
                  },
                }
              : child
          )
        : children}
    </div>
  )
}

export function TabsList({
  children,
  activeTab,
  setActiveTab,
  className = "",
}) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {Array.isArray(children)
        ? children.map((child) =>
            child?.props?.value
              ? {
                  ...child,
                  props: {
                    ...child.props,
                    activeTab,
                    setActiveTab,
                  },
                }
              : child
          )
        : children}
    </div>
  )
}

export function TabsTrigger({
  value,
  children,
  activeTab,
  setActiveTab,
  className = "",
}) {
  const active = activeTab === value

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`px-4 py-2 rounded-lg transition ${
        active
          ? 'bg-violet-600 text-white'
          : 'bg-white/5 text-gray-300'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function TabsContent({
  value,
  activeTab,
  children,
  className = "",
}) {
  if (value !== activeTab) return null

  return <div className={className}>{children}</div>
}