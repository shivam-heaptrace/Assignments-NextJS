import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div>
      <h1>Posts</h1>
      <p>Static Params</p>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
      <p>Dynamic Params</p>
      <ul>
        {Array.from({ length: 10 }, (_, i) => {
          const slug = `post-${i + 1}`;

          return (
            <li key={slug}>
              <Link href={`/posts/${slug}`}>{slug}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
