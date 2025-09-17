import React from 'react';
import type { Todo, TodoForm, TodoPayload } from '../types/todo';

type TodoFormProps = {
  form: TodoForm;
  setForm: React.Dispatch<React.SetStateAction<TodoForm>>;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

export default function TodoForm({ form, setForm, setTodos }: TodoFormProps) {
  const isEditing = form.id !== null;

  function addTodo(payload: TodoPayload) {
    const todo = {
      id: Date.now(),
      ...payload,
      isComplete: false,
    };
    setTodos((prev) => [...prev, todo]);
  }

  function updateTodo(id: number, payload: TodoPayload) {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        if (payload.title !== '' && payload.description !== '') {
          return {
            ...todo,
            title: payload.title,
            description: payload.description,
          };
        }
        return todo;
      })
    );
  }

  function reset() {
    setForm({
      id: null,
      title: '',
      description: '',
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.title.trim()) return;

    const data = {
      title: form.title,
      description: form.description,
    };

    if (form.id) updateTodo(form.id, data);
    else addTodo(data);

    reset();
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {form.id && (
          <input
            type="hidden"
            name="id"
            value={form.id}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm({ ...form, id: Number(e.target.value) })
            }
          />
        )}

        <div>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm({ ...form, title: e.target.value })
            }
            placeholder="Todo's title"
          />
        </div>

        <div>
          <textarea
            name="description"
            value={form.description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setForm({ ...form, description: e.target.value })
            }
          ></textarea>
        </div>

        <button type="submit">{`${isEditing ? 'Update' : 'Add'}`}</button>
      </form>
    </div>
  );
}
