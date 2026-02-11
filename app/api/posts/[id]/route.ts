import { NextResponse } from "next/server";

const posts = [
  { id: "1", title: "First Post", content: "This is the first post content." },
  {
    id: "2",
    title: "Second Post",
    content: "This is the second post content.",
  },
  { id: "3", title: "Third Post", content: "This is the third post content." },
];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: ID } = await params;
  const post = posts.find((p) => p.id === ID);

  if (!post) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}
