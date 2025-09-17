import React from 'react';
import TodoItem from './TodoItem';
import type { Todo, TodoForm } from '../types/todo';

type TodoListProps = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  setForm: React.Dispatch<React.SetStateAction<TodoForm>>;
};

export default function TodoList({ todos, setTodos, setForm }: TodoListProps) {
  return (
    <div>
      <div>
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              setTodos={setTodos}
              setForm={setForm}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
