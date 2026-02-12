export const posts = [
  {
    slug: "first-post",
    title: "First Post",
    content: "This is the first post.",
  },
  {
    slug: "second-post",
    title: "Second Post",
    content: "This is the second post.",
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getAllPosts() {
  return posts;
}
