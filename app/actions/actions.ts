"use server";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  const body = formData.get("body");

  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      title,
      body,
      userId: 1,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to create post");
  }

  console.log("Post Created!");
}
