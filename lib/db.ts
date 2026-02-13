export type Todo = {
  id: string;
  title: string;
};

let todos: Todo[] = [];

export function getTodos() {
  return todos;
}

export function addTodo(title: string) {
  const newTodo = { id: crypto.randomUUID(), title };
  todos.push(newTodo);
  return newTodo;
}

export function updateTodo(id: string, title: string) {
  todos = todos.map((t) => (t.id === id ? { ...t, title } : t));
}

export function deleteTodo(id: string) {
  todos = todos.filter((t) => t.id !== id);
}
