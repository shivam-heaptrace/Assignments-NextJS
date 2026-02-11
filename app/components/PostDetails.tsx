"use client";

import { useState } from "react";

type Props = {
  postId: string;
  title: string;
};

type Post = {
  id: string;
  title: string;
  content: string;
};

export default function PostDetails({ postId, title }: Props) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPost = async () => {
    setLoading(true);

    const res = await fetch(`/api/posts/${postId}`);
    const data = await res.json();

    setPost(data);
    setLoading(false);
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <button onClick={fetchPost} style={{ cursor: "pointer" }}>
        {title}
      </button>

      <p style={{ color: "blue", fontSize: "12px" }}>
        🔵 Post details loaded using Client-Side Rendering (CSR)
      </p>

      {loading && <p>Loading...</p>}

      {post && (
        <div style={{ marginTop: "5px", paddingLeft: "10px" }}>
          <p>{post.content}</p>
        </div>
      )}
    </div>
  );
}
