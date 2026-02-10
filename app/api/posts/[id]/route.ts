import { NextRequest } from "next/server";
import { posts } from "../../../data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const idx = posts.findIndex((post) => post.id === parseInt(id));

  if (idx !== -1) {
    const post = posts[idx];
    return Response.json(post);
  }
  return Response.json("Element doesn't exist", {
    status: 404,
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = (await params).id;
  const idx = posts.findIndex((post) => post.id === parseInt(id));
  if (idx !== -1) {
    posts[idx].content = (await request.json()).content;
    return Response.json(posts[idx]);
  }
  return Response.json("Element doesn't exist");
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const idx = posts.findIndex((post) => post.id === parseInt(id));

  if (idx !== -1) {
    let deletedPost = posts[idx];
    posts.splice(idx, 1);
    return Response.json(deletedPost);
  }
  return Response.json("Element doesn't exist");
}
