import React from 'react'
import MoodSelector from './MoodSelector.js'
import TodoList from './TodoList.js'

function TodayCard({ entry, onUpdate }) {
  const today = new Date().toLocaleDateString()

  if (!entry) {
    return (
      <div className="today-card empty">
        <h2>🌅 Today - {today}</h2>
        <p>No entry for today yet. Create one above!</p>
      </div>
    )
  }

  return (
    <div className="today-card">
      <h2>🌅 Today - {today}</h2>
      <div className="entry-content">
        <div className="mood-section">
          <MoodSelector value={entry.mood} onChange={(mood) => onUpdate(entry.id, { mood })} />
        </div>
        <div className="text-content">
          <h3>{entry.title}</h3>
          <p>{entry.content}</p>
        </div>
        <TodoList todos={entry.todos || []} onChange={(todos) => onUpdate(entry.id, { todos })} />
      </div>
    </div>
  )
}

export default TodayCard