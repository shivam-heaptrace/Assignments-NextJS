"use client";

export default function ErrorBoundary({ error }: { error: Error }) {
  return (
    <div style={{ color: "red" }}>
      <p
        style={{
          textAlign: "center",
          fontWeight: "bolder",
          marginTop: "100px",
        }}
      >
        {error.message}
      </p>
    </div>
  );
}
