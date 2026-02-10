import { NextRequest } from "next/server";
import { posts } from "../../data";

export async function GET(request: NextRequest) {
  return Response.json(posts);
}

export async function POST(request: Request) {
  try {
    const post = await request.json();

    let postID = (posts.length ? posts[posts.length - 1].id : 0) + 1;

    const newPost = {
      id: postID,
      content: `${post.content}`,
    };

    posts.push(newPost);

    return new Response(JSON.stringify(newPost), {
      headers: { "Content-Type": "application/json" },
      status: 201,
    });
  } catch (error) {
    console.error(error);
  }
}
