export const dynamic = "force-dynamic";

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/2", {
    cache: "no-store",
  });
  return res.json();
}

export default async function SSRPage() {
  const data = await getData();

  return (
    <div>
      <h2>Server-Side Rendering (SSR)</h2>
      <p>{data.title}</p>
    </div>
  );
}
