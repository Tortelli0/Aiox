import React from 'react'

export default function Header({ title = 'Web Tool' }) {
  return (
    <header className="px-4 py-3 shadow-sm bg-base-100">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost">Docs</button>
          <button className="btn btn-primary">Sign in</button>
        </div>
      </div>
    </header>
  )
}
