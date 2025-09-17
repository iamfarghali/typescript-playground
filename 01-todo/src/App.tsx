import { useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

import type { Todo, TodoForm as TodoFormType } from './types/todo';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [form, setForm] = useState<TodoFormType>({
    id: null,
    title: '',
    description: '',
  });

  return (
    <main>
      <h1>Todo</h1>
      <TodoForm form={form} setForm={setForm} setTodos={setTodos} />
      <TodoList todos={todos} setTodos={setTodos} setForm={setForm} />
    </main>
  );
}

export default App;
