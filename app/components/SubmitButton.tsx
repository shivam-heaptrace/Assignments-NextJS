"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-3 py-1 bg-black text-white rounded cursor-pointer"
    >
      {pending ? "Processing..." : label}
    </button>
  );
}
