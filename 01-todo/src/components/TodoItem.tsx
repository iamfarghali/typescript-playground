import type { Todo, TodoForm } from '../types/todo';

type TodoItemProps = {
  todo: Todo;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  setForm: React.Dispatch<React.SetStateAction<TodoForm>>;
};

export default function TodoItem({ todo, setTodos, setForm }: TodoItemProps) {
  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function toggleCompleteStatus(id: number) {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isComplete: !todo.isComplete };
        }
        return todo;
      })
    );
  }

  function handleEdit(
    id: number,
    payload: { title: string; description: string }
  ) {
    setForm({ id: id, ...payload });
  }

  return (
    <li>
      <input
        type="checkbox"
        onChange={() => toggleCompleteStatus(todo.id)}
        checked={todo.isComplete}
      />
      <span>
        <b>{todo.title}</b>
      </span>{' '}
      <span>{todo.description}</span>
      <button
        onClick={() =>
          handleEdit(todo.id, {
            title: todo.title,
            description: todo.description ? todo.description : '',
          })
        }
      >
        Edit
      </button>
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
}
