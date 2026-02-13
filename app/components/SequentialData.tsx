async function getUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

async function getUserPosts(userId: number) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function SequentialData() {
  // ✅ Sequential fetching
  const user = await getUser();
  const posts = await getUserPosts(user.id);

  return (
    <div className="border p-4 rounded">
      <h2 className="text-xl font-semibold">Sequential Fetch</h2>
      <p>User: {user.name}</p>
      <p>User Posts: {posts.length}</p>
    </div>
  );
}
