import ServerStats from "../components/ServerStats";
import ClientUsers from "../components/ClientUsers";
import SequentialData from "../components/SequentialData";
import { createPost } from "../actions/actions";

export default function DashboardPage() {
  return (
    <div className="p-10 space-y-10" style={{ fontFamily: "monospace" }}>
      <h1 className="text-3xl font-bold" style={{ textAlign: "center" }}>
        Dashboard
      </h1>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          flexWrap: "wrap",
        }}
      >
        {/* Server Component - Parallel Fetch */}
        <ServerStats />

        {/* Server Component - Sequential Fetch */}
        <SequentialData />

        {/* Client Component Fetch */}
        <ClientUsers />
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        {/* Server Action Form */}
        <form
          action={createPost}
          className="space-y-4 border p-4 rounded"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            padding: "20px",
            background: "wheat",
            borderRadius: "10px",
          }}
        >
          <h2 className="text-xl font-semibold" style={{ textAlign: "center" }}>
            Create Post
          </h2>
          <input
            type="text"
            name="title"
            placeholder="Post Title"
            className="border p-2 w-full"
            required
            style={{ borderRadius: "10px", padding: "10px" }}
          />

          <textarea
            name="body"
            placeholder="Post Body"
            className="border p-2 w-full"
            required
            style={{ borderRadius: "10px", padding: "10px" }}
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
            style={{ borderRadius: "10px", padding: "10px" }}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
