import ThemeToggle from "../components/ThemeToggle";

export default function Home() {
  return (
    <main
      className="flex flex-col items-center justify-center min-h-screen gap-4"
      style={{ textAlign: "center" }}
    >
      <h1 className="text-2xl font-bold">Theme Toggle App</h1>
      <ThemeToggle />
    </main>
  );
}
