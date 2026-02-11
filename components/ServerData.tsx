async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/3", {
    cache: "no-store",
  });
  return res.json();
}

export default async function ServerData() {
  const data = await getData();

  return <p>{data.title}</p>;
}
