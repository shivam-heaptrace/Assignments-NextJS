export type Post = {
  id: number;
  content: string;
};

function generatePosts() {
  let posts: Post[] = [];
  for (let i = 1; i < 100; i++) {
    posts.push({
      id: i,
      content: `post content ${i}`,
    });
  }
  return posts;
}

declare global {
  var postsStore: Post[] | undefined;
}

export const posts =
  globalThis.postsStore ?? (globalThis.postsStore = generatePosts());
