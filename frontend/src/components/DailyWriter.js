import React, { useState, useEffect } from 'react'

function DailyWriter() {
  const [entry, setEntry] = useState('')
  const today = new Date().toDateString()

  useEffect(() => {
    const saved = localStorage.getItem(`entry_${today}`)
    if (saved) setEntry(saved)
  }, [today])

  const handleChange = (e) => {
    setEntry(e.target.value)
    localStorage.setItem(`entry_${today}`, e.target.value)
  }

  return (
    <div className="daily-writer">
      <h2>📝 Write About Your Day</h2>
      <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      <textarea
        value={entry}
        onChange={handleChange}
        placeholder="How was your day? What happened? How are you feeling?"
        rows={8}
        className="daily-textarea"
      />
      <div>{entry.length} characters</div>
    </div>
  )
}

export default DailyWriter