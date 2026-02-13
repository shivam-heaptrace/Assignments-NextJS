"use server";

export async function createPost(
  prevState: { message: string },
  formData: FormData,
) {
  const title = formData.get("title") as string;

  if (!title || title.length < 3) {
    return { message: "Title must be at least 3 characters." };
  }

  // Simulate DB save
  await new Promise((resolve) => setTimeout(resolve, 15000));

  console.log("Saved post:", title);

  return { message: "Post created successfully!" };
}
