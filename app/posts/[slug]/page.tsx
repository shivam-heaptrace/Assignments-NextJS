import { getAllPosts, getPost } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// 1️⃣ Pre-generate specific routes at build time
export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// 2️⃣ Allow fallback for new dynamic routes
export const dynamicParams = true;

// 3️⃣ Dynamic metadata per page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {
      // title: "Post Not Found",
      title: `${slug}`,
    };
  }

  return {
    title: post.title,
    description: post.content,
  };
}

// 4️⃣ Page component
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    // notFound();
    return (
      <div>
        <p>title: {slug}</p>
        <p>content: This is the {slug}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>{post!.title}</h1>
      <p>{post!.content}</p>
    </div>
  );
}
