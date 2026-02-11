"use client";

import { useEffect, useState } from "react";

export default function CSRPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/4")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <div>
      <h2>Client-Side Rendering (CSR)</h2>
      <p>{data ? data.title : "Loading..."}</p>
    </div>
  );
}
