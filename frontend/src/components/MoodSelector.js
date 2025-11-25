import React from 'react'

const moods = ['😄', '😊', '😐', '😔', '😡', '😴']

function MoodSelector({ value, onChange }) {
  return (
    <div className="mood-selector">
      <label>Mood:</label>
      <div className="mood-options">
        {moods.map(mood => (
          <button key={mood} type="button" className={`mood-btn ${value === mood ? 'selected' : ''}`} onClick={() => onChange(mood)}>{mood}</button>
        ))}
      </div>
    </div>
  )
}

export default MoodSelector