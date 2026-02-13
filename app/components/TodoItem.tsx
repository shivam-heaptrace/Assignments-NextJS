"use client";

import { useOptimistic } from "react";
import { removeTodo } from "../actions/todoActions";
import TodoForm from "./TodoForm";
import { editTodo } from "../actions/todoActions";

export default function TodoItem({ todo }: any) {
  const [optimisticTodo, removeOptimistic] = useOptimistic(todo, () => null);

  if (!optimisticTodo) return null;

  async function handleDelete(formData: FormData) {
    removeOptimistic(null);
    await removeTodo(formData);
  }

  return (
    <div className="flex flex-col p-2 gap-3">
      <TodoForm
        action={editTodo}
        defaultValue={todo.title}
        id={todo.id}
        buttonLabel="Update"
      />

      <form action={handleDelete} className="text-center">
        <input type="hidden" name="id" value={todo.id} />
        <button className="bg-red-500 cursor-pointer hover:not-focus:bg-red-800 px-3 py-1">
          Delete
        </button>
      </form>
    </div>
  );
}
