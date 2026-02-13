"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-10">
      <h2 className="text-red-500">Something went wrong!</h2>
      <button
        onClick={() => reset()}
        className="bg-black text-white px-4 py-2 mt-4"
      >
        Try again
      </button>
    </div>
  );
}
