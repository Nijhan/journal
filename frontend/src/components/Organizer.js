import React, { useState, useEffect } from 'react'

function Organizer() {
  const [goals, setGoals] = useState([])
  const [priorities, setPriorities] = useState([])
  const [schedule, setSchedule] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    const savedGoals = localStorage.getItem('organizer_goals')
    const savedPriorities = localStorage.getItem('organizer_priorities')
    const savedSchedule = localStorage.getItem('organizer_schedule')
    const savedNotes = localStorage.getItem('organizer_notes')
    if (savedGoals) setGoals(JSON.parse(savedGoals))
    if (savedPriorities) setPriorities(JSON.parse(savedPriorities))
    if (savedSchedule) setSchedule(savedSchedule)
    if (savedNotes) setNotes(savedNotes)
  }, [])

  const save = (key, value) => localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
  const addGoal = (text) => { const newGoals = [...goals, { id: Date.now(), text, completed: false }]; setGoals(newGoals); save('organizer_goals', newGoals) }
  const addPriority = (text) => { const newPriorities = [...priorities, { id: Date.now(), text, completed: false }]; setPriorities(newPriorities); save('organizer_priorities', newPriorities) }
  const toggle = (list, setList, id, key) => { const updated = list.map(item => item.id === id ? { ...item, completed: !item.completed } : item); setList(updated); save(key, updated) }
  const deleteItem = (list, setList, id, key) => { const updated = list.filter(item => item.id !== id); setList(updated); save(key, updated) }

  return (
    <div className="organizer">
      <h2>🗂️ Organize Your Life</h2>
      <div className="organizer-grid">
        <div className="organizer-section">
          <h3>🎯 Goals</h3>
          <AddItemForm onAdd={addGoal} placeholder="Add a goal..." />
          <ItemList items={goals} onToggle={(id) => toggle(goals, setGoals, id, 'organizer_goals')} onDelete={(id) => deleteItem(goals, setGoals, id, 'organizer_goals')} />
        </div>
        <div className="organizer-section">
          <h3>⭐ Priorities</h3>
          <AddItemForm onAdd={addPriority} placeholder="Add a priority..." />
          <ItemList items={priorities} onToggle={(id) => toggle(priorities, setPriorities, id, 'organizer_priorities')} onDelete={(id) => deleteItem(priorities, setPriorities, id, 'organizer_priorities')} />
        </div>
        <div className="organizer-section">
          <h3>📅 Schedule</h3>
          <textarea value={schedule} onChange={(e) => { setSchedule(e.target.value); save('organizer_schedule', e.target.value) }} placeholder="Plan your day/week..." rows={6} />
        </div>
        <div className="organizer-section">
          <h3>📋 Notes</h3>
          <textarea value={notes} onChange={(e) => { setNotes(e.target.value); save('organizer_notes', e.target.value) }} placeholder="Important notes, ideas, reminders..." rows={6} />
        </div>
      </div>
    </div>
  )
}

function AddItemForm({ onAdd, placeholder }) {
  const [text, setText] = useState('')
  const handleSubmit = (e) => { e.preventDefault(); if (text.trim()) { onAdd(text.trim()); setText('') } }
  return (
    <form onSubmit={handleSubmit} className="add-item-form">
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} />
      <button type="submit">+</button>
    </form>
  )
}

function ItemList({ items, onToggle, onDelete }) {
  return (
    <ul className="item-list">
      {items.map(item => (
        <li key={item.id} className={item.completed ? 'completed' : ''}>
          <input type="checkbox" checked={item.completed} onChange={() => onToggle(item.id)} />
          <span>{item.text}</span>
          <button onClick={() => onDelete(item.id)}>×</button>
        </li>
      ))}
    </ul>
  )
}

export default Organizer