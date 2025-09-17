export type Todo = {
  id: number;
  title: string;
  description?: string;
  isComplete: boolean;
};

export type TodoForm = {
  id: number | null;
  title: string;
  description: string;
};

export type TodoPayload = Omit<Todo, 'id' | 'isComplete'>;
