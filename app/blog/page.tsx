import PostDetails from "../components/PostDetails";

type Post = {
  id: string;
  title: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store", // Ensures SSR
  });

  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div style={{ padding: "20px" }}>
      <h1>📘 Blog Page</h1>

      <p style={{ color: "green" }}>
        ✅ This post list is rendered using Server-Side Rendering (SSR)
      </p>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <PostDetails postId={post.id} title={post.title} />
          </li>
        ))}
      </ul>
    </div>
  );
}
