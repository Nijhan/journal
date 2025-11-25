import React, { useState } from 'react'
import MoodSelector from './MoodSelector.js'

function EntryForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [mood, setMood] = useState('😊')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    onSubmit({ title: title.trim(), content: content.trim(), mood, todos: [] })
    setTitle('')
    setContent('')
    setMood('😊')
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <h2>✍️ New Entry</h2>
      <input type="text" placeholder="Entry title..." value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="What's on your mind?" value={content} onChange={(e) => setContent(e.target.value)} rows={4} required />
      <MoodSelector value={mood} onChange={setMood} />
      <button type="submit">Save Entry</button>
    </form>
  )
}

export default EntryForm