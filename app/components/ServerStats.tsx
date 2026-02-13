async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function ServerStats() {
  // ✅ Parallel fetching
  const [users, posts] = await Promise.all([getUsers(), getPosts()]);

  return (
    <div className="border p-4 rounded">
      <h2 className="text-xl font-semibold">Server Stats (Parallel)</h2>
      <p>Total Users: {users.length}</p>
      <p>Total Posts: {posts.length}</p>
    </div>
  );
}
