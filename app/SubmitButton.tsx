"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="cursor-pointer rounded-full bg-sky-500 p-3 hover:bg-sky-700"
      type="submit"
      disabled={pending}
    >
      {pending ? "Creating..." : "Create Post"}
    </button>
  );
}
