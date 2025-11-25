import React, { useState } from 'react'
import TodoList from './TodoList.js'
import MoodSelector from './MoodSelector.js'

function EntryCard({ entry, onDelete, onUpdate }) {
  const [expanded, setExpanded] = useState(false)
  const date = new Date(entry.date).toLocaleDateString()
  const preview = entry.content.length > 100 ? entry.content.slice(0, 100) + '...' : entry.content

  return (
    <div className="entry-card">
      <div className="entry-header">
        <div className="entry-info">
          <span className="mood">{entry.mood}</span>
          <div>
            <h3>{entry.title}</h3>
            <span className="date">{date}</span>
          </div>
        </div>
        <div className="entry-actions">
          <button onClick={() => setExpanded(!expanded)}>{expanded ? '↑' : '↓'}</button>
          <button onClick={() => onDelete(entry.id)} className="delete-btn">🗑️</button>
        </div>
      </div>
      <p className="content">{expanded ? entry.content : preview}</p>
      {expanded && (
        <div className="expanded-content">
          <MoodSelector value={entry.mood} onChange={(mood) => onUpdate(entry.id, { mood })} />
          <TodoList todos={entry.todos || []} onChange={(todos) => onUpdate(entry.id, { todos })} />
        </div>
      )}
    </div>
  )
}

export default EntryCard