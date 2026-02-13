import { getTodos } from "../lib/db";
import { createTodo } from "./actions/todoActions";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

export default function Home() {
  const todos = getTodos();

  return (
    <main className="max-w-xl mx-auto mt-10 space-y-6">
      <h1 className="text-2xl font-bold">Todo App</h1>

      {/* Create */}
      <TodoForm action={createTodo} buttonLabel="Add" />

      {/* List */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </main>
  );
}
