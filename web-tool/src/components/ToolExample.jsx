import React, { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function ToolExample() {
  const [items, setItems] = useLocalStorage('webtool.items', [])
  const [text, setText] = useState('')

  function add() {
    if (!text.trim()) return
    const next = [{ id: Date.now(), text: text.trim() }, ...items]
    setItems(next)
    setText('')
  }

  function remove(id) {
    setItems(items.filter((i) => i.id !== id))
  }

  function exportJSON() {
    try {
      const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'webtool-notes.json'
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      console.error('Export failed', e)
    }
  }

  function importJSON(file) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result)
        if (Array.isArray(parsed)) setItems(parsed)
      } catch (err) {
        console.error('Invalid JSON')
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title">Quick Notes</h2>
          <div className="flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="input input-bordered flex-1"
              placeholder="Write a note"
              aria-label="note-input"
            />
            <button className="btn btn-primary" onClick={add}>Add</button>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button className="btn btn-sm" onClick={exportJSON}>Export JSON</button>
            <label className="btn btn-sm btn-ghost gap-2">
              Import
              <input
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => importJSON(e.target.files[0])}
              />
            </label>
            <div className="ml-auto text-sm text-muted">{items.length} notes</div>
          </div>

          <div className="mt-4 space-y-2">
            {items.length === 0 && <p className="text-sm text-muted">No notes yet.</p>}
            {items.map((it) => (
              <div key={it.id} className="flex items-center justify-between p-2 border rounded">
                <div className="break-words">{it.text}</div>
                <button className="btn btn-sm btn-ghost" onClick={() => remove(it.id)}>Remove</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
