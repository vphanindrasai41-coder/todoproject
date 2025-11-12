import { useState } from 'react'
import TodoItem from './TodoItem'
import './TodoList.css'

function TodoList() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')

  const addTask = () => {
    if (inputValue.trim() === '') return

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }

    setTasks([...tasks, newTask])
    setInputValue('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const updateTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h1 className="todo-title">My Todo List</h1>

        <div className="todo-input-container">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="add-button" onClick={addTask}>
            <span>+</span> Add Task
          </button>
        </div>

        <div className="todo-stats">
          <span className="stat">Total: {tasks.length}</span>
          <span className="stat">Completed: {tasks.filter(t => t.completed).length}</span>
          <span className="stat">Pending: {tasks.filter(t => !t.completed).length}</span>
        </div>

        <div className="todo-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Add one to get started!</p>
            </div>
          ) : (
            tasks.map(task => (
              <TodoItem
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onToggle={toggleComplete}
                onUpdate={updateTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default TodoList
