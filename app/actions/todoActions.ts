"use server";

import { revalidatePath } from "next/cache";
import { addTodo, updateTodo, deleteTodo } from "@/lib/db";

export async function createTodo(prevState: any, formData: FormData) {
  const title = formData.get("title") as string;

  if (!title || title.length < 3) {
    return { error: "Title must be at least 3 characters" };
  }

  addTodo(title);
  revalidatePath("/");
  return { success: true };
}

export async function editTodo(prevState: any, formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;

  if (!title || title.length < 3) {
    return { error: "Title must be at least 3 characters" };
  }

  updateTodo(id, title);
  revalidatePath("/");
  return { success: true };
}

export async function removeTodo(formData: FormData) {
  const id = formData.get("id") as string;
  deleteTodo(id);
  revalidatePath("/");
}
