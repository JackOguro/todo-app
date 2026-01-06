import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'
import { TodoFooter } from './components/TodoFooter'

function App() {
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    remainingCount,
    completedCount,
  } = useTodos()

  return (
    <div className="app">
      <header className="app-header">
        <h1>TODO</h1>
      </header>
      <main className="todo-container">
        <TodoInput onAdd={addTodo} />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
        {todos.length > 0 && (
          <TodoFooter
            remainingCount={remainingCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}
      </main>
    </div>
  )
}

export default App
