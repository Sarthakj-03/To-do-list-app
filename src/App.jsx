import { useState } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTodo = (e) => {
    e.preventDefault();
    const trimmed = task.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, completed: false }
    ]);
    setTask('');
  };

  const toggleCompleted = (id) => {
    setTodos((prev) => prev.map((item) => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.completed));
  };

  const filteredTodos = todos.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>Todo List</h1>

      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a task"
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      <div className="todo-actions">
        <div className="filters">
          <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
          <button onClick={() => setFilter('active')} className={filter === 'active' ? 'active' : ''}>Active</button>
          <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Completed</button>
        </div>

        <button onClick={clearCompleted} disabled={!todos.some((t) => t.completed)}>
          Clear Completed
        </button>
      </div>

      <ul className="todo-list">
        {filteredTodos.length ? (
          filteredTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleCompleted(todo.id)}
                aria-label={`Mark ${todo.text} as ${todo.completed ? 'active' : 'completed'}`}
              />
              <span>{todo.text}</span>
              <button onClick={() => removeTodo(todo.id)} aria-label={`Delete ${todo.text}`}>
                ✕
              </button>
            </li>
          ))
        ) : (
          <li className="empty-state">No tasks yet. Add your first todo!</li>
        )}
      </ul>

      <div className="summary">{todos.filter((t) => !t.completed).length} tasks left</div>
    </div>
  );
}

export default App;
