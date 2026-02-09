"use client";
import { useState } from "react";
import { Card } from "../../components/card";
import Link from "next/link";

export default function Users() {
  const [userID, setUserID] = useState("");

  return (
    <Card>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <h1>Users</h1>
        <div>
          <input
            type="text"
            value={userID}
            onChange={(e) => setUserID(e.target.value)}
            placeholder="Enter UserID"
            style={{
              padding: "10px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          />
        </div>
        {userID ? <Link href={`/users/${userID}`}>Click Me</Link> : ""}
      </div>
    </Card>
  );
}
