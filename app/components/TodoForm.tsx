"use client";

import { useActionState } from "react";
import SubmitButton from "./SubmitButton";

type FormState = {
  error?: string;
};

type Props = {
  action: any;
  defaultValue?: string;
  id?: string;
  buttonLabel: string;
};

export default function TodoForm({
  action,
  defaultValue = "",
  id,
  buttonLabel,
}: Props) {
  const [state, formAction] = useActionState<FormState>(action, {});

  return (
    <form action={formAction} className="flex gap-2 items-center flex-col">
      {id && <input type="hidden" name="id" value={id} />}

      <input
        name="title"
        defaultValue={defaultValue}
        placeholder="Enter title"
        className="border px-2 py-1 padding px-3 py-4"
      />
      <SubmitButton label={buttonLabel} />
      {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
    </form>
  );
}
