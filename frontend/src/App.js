import React, { useState, useEffect } from 'react'
import TodayCard from './components/TodayCard.js'
import EntryForm from './components/EntryForm.js'
import EntryList from './components/EntryList.js'
import DailyWriter from './components/DailyWriter.js'
import Organizer from './components/Organizer.js'

function App() {
  const [entries, setEntries] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [activeTab, setActiveTab] = useState('journal')

  useEffect(() => {
    const saved = localStorage.getItem('journalEntries')
    if (saved) setEntries(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('journalEntries', JSON.stringify(entries))
  }, [entries])

  const addEntry = (entry) => {
    setEntries([{ ...entry, id: Date.now(), date: new Date().toISOString() }, ...entries])
    setShowForm(false)
  }

  const deleteEntry = (id) => setEntries(entries.filter(entry => entry.id !== id))
  const updateEntry = (id, updates) => setEntries(entries.map(entry => entry.id === id ? { ...entry, ...updates } : entry))
  
  const today = new Date().toDateString()
  const todayEntry = entries.find(entry => new Date(entry.date).toDateString() === today)

  return (
    <div className="app">
      <header>
        <h1>📖 My Journal</h1>
        <div className="tab-nav">
          <button className={activeTab === 'journal' ? 'active' : ''} onClick={() => setActiveTab('journal')}>📝 Journal</button>
          <button className={activeTab === 'write' ? 'active' : ''} onClick={() => setActiveTab('write')}>✍️ Write</button>
          <button className={activeTab === 'organize' ? 'active' : ''} onClick={() => setActiveTab('organize')}>🗂️ Organize</button>
        </div>
      </header>
      
      {activeTab === 'journal' && (
        <>
          <div className="journal-actions">
            <button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : '+ New Entry'}</button>
          </div>
          {showForm && <EntryForm onSubmit={addEntry} />}
          <TodayCard entry={todayEntry} onUpdate={updateEntry} />
          <EntryList entries={entries.filter(entry => new Date(entry.date).toDateString() !== today)} onDelete={deleteEntry} onUpdate={updateEntry} />
        </>
      )}
      
      {activeTab === 'write' && <DailyWriter />}
      {activeTab === 'organize' && <Organizer />}
    </div>
  )
}

export default App