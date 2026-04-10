import { useTodos } from './hooks/useTodos';
import TodoInput from './components/todoInput';
import TodoItem from './components/todoItem';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  return (
    <div className="min-h-screen bg-background text-customText p-[10px]">
      <div className="max-w-2xl mx-auto">
        <header className="mt-[50px] md:mt-25 mb-5 text-center">
          <h1 className="text-[64px] font-extrabold tracking-tight text-accent uppercase leading-none">
            TODO APP
          </h1>
        </header>
        <TodoInput onAdd={addTodo} />
        <div className="space-y-1">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;