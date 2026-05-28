import React from 'react'
import Header from './components/Header'
import ToolExample from './components/ToolExample'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header title="Developer Quick Tool" />
      <main className="flex-1 py-6">
        <ToolExample />
      </main>
      <footer className="py-4 text-center text-sm text-muted">Built with React, Vite, Tailwind & DaisyUI</footer>
    </div>
  )
}
