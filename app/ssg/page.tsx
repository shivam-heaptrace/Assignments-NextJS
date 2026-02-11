// Static by default (SSG)

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    cache: "force-cache", // Explicit SSG
  });
  return res.json();
}

export default async function SSGPage() {
  const data = await getData();

  return (
    <div>
      <h2>Static Rendering (SSG)</h2>
      <p>{data.title}</p>
    </div>
  );
}
