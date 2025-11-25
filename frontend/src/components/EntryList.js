import React from 'react'
import EntryCard from './EntryCard.js'

function EntryList({ entries, onDelete, onUpdate }) {
  if (entries.length === 0) {
    return (
      <div className="entry-list">
        <h2>📅 Past Entries</h2>
        <p className="empty-state">No past entries yet.</p>
      </div>
    )
  }

  return (
    <div className="entry-list">
      <h2>📅 Past Entries ({entries.length})</h2>
      <div className="entries">
        {entries.map(entry => <EntryCard key={entry.id} entry={entry} onDelete={onDelete} onUpdate={onUpdate} />)}
      </div>
    </div>
  )
}

export default EntryList