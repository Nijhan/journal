import React, { useState } from 'react'

function TodoList({ todos, onChange }) {
  const [newTodo, setNewTodo] = useState('')

  const addTodo = (e) => {
    e.preventDefault()
    if (!newTodo.trim()) return
    onChange([...todos, { id: Date.now(), text: newTodo.trim(), completed: false }])
    setNewTodo('')
  }

  const toggleTodo = (id) => onChange(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  const deleteTodo = (id) => onChange(todos.filter(todo => todo.id !== id))

  return (
    <div className="todo-list">
      <h4>✓ To-Do ({todos.filter(t => !t.completed).length}/{todos.length})</h4>
      <form onSubmit={addTodo} className="todo-form">
        <input type="text" placeholder="Add a task..." value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
        <button type="submit">+</button>
      </form>
      {todos.length > 0 && (
        <ul className="todos">
          {todos.map(todo => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
              <span>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)}>×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TodoList