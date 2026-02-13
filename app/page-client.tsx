"use client";

import { createPost } from "./actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "./SubmitButton";

export default function PageClient() {
  const [state, formAction] = useFormState(createPost, {
    message: "",
  });

  return (
    <main
      className="flex flex-col gap-5"
      style={{ padding: "2rem", fontFamily: "sans-serif" }}
    >
      <h1 className="text-center">Create New Post</h1>

      <form className="flex gap-20" action={formAction}>
        <input
          type="text"
          className="p-3"
          name="title"
          placeholder="Enter post title"
          required
        />
        <SubmitButton />
      </form>

      {state.message && <p style={{ marginTop: "1rem" }}>{state.message}</p>}
    </main>
  );
}
