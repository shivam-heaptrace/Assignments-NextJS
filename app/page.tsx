"use client";

import { useEffect, useState, useRef } from "react";
import type { Post } from "./data";
import "../styles/style.css";

export default function Home() {
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [createPost, setCreatePost] = useState<{
    state: Boolean;
    content: string;
  }>({
    state: false,
    content: "",
  });

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    if (value == "") {
      fetch("/api/posts")
        .then((res) => res.json())
        .then((data) => setPosts(data));
      return;
    }

    if (isNaN(parseInt(value))) {
      return;
    }

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(() => {
      handleClick(parseInt(value));
    }, 1000);
  }

  function handleClick(id: number) {
    fetch(`/api/posts/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Post ${id} not found`);
        }
        return res.json();
      })
      .then((data) => setPosts([data]))
      .catch((err) => {
        console.error("Error searching post:", err);
        setPosts([]);
      });
  }

  useEffect(() => {
    fetch("/api/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "20px" }}>
        <button
          onClick={() =>
            setCreatePost({ ...createPost, state: !createPost.state })
          }
        >
          New Post
        </button>
        <input
          type="text"
          placeholder="Search Post"
          style={{ boxShadow: "2px 3px 3px black", textAlign: "center" }}
          // onChange={(e) => {
          //   handleClick(parseInt(e.target.value));
          // }}
          onChange={handleSearchChange}
        />
      </div>
      {createPost.state ? (
        <div
          className="card"
          style={{
            margin: "20px",
            borderRadius: "10px",
            width: "180px",
            alignSelf: "center",
            boxShadow: "2px 3px 3px black",
          }}
        >
          <label htmlFor="">
            Content :
            <input
              type="text"
              value={createPost.content}
              onChange={(e) =>
                setCreatePost({ ...createPost, content: e.target.value })
              }
            />
          </label>
          <button
            onClick={() => {
              {
                fetch(`/api/posts/`, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    content: createPost.content,
                  }),
                })
                  .then((res) => res.json())
                  .then((newPost) => {
                    setPosts((prev) => [...prev, newPost]);
                    setCreatePost({
                      state: false,
                      content: "",
                    });
                  })
                  .catch((err) => console.error("Error adding post:", err));
              }
            }}
          >
            Submit
          </button>
        </div>
      ) : (
        <></>
      )}
      <ul>
        {posts.map((post) => (
          <li
            key={post.id}
            // onClick={() => handleClick(post.id)}
          >
            <div className="card">
              <span>Id : {post.id}</span>
              <label htmlFor="">
                Content :
                <input
                  type="text"
                  value={post.content}
                  onChange={(e) => {
                    setPosts((prev) =>
                      prev.map((p) =>
                        p.id === post.id
                          ? { ...p, content: e.target.value }
                          : p,
                      ),
                    );
                  }}
                />
              </label>
              <div style={{ display: "flex", gap: "20px" }}>
                <button
                  onClick={() => {
                    fetch(`/api/posts/${post.id}`, {
                      method: "PUT",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({ content: post.content }),
                    })
                      .then((res) => res.json())
                      .then((updatedPost) => {
                        setPosts((prev) =>
                          prev.map((p) => (p.id === post.id ? updatedPost : p)),
                        );
                      })
                      .catch((err) =>
                        console.error("Error updating post:", err),
                      );
                  }}
                >
                  Update
                </button>{" "}
                <button
                  className="delete"
                  onClick={() => {
                    fetch(`/api/posts/${post.id}`, {
                      method: "DELETE",
                      headers: {
                        "Content-Type": "application/json",
                      },
                    })
                      .then((res) => res.json())
                      .then(() => {
                        setPosts((prev) =>
                          prev.filter((p) => p.id !== post.id),
                        );
                      })
                      .catch((err) =>
                        console.error("Error deleting post:", err),
                      );
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
