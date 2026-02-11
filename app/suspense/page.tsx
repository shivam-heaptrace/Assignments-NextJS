import { Suspense } from "react";
import ServerData from "@/components/ServerData";

export const dynamic = "force-dynamic";

export default function SSRPage() {
  return (
    <div>
      <h2>SSR with Suspense (Server Component)</h2>

      <Suspense fallback={<p>Loading...</p>}>
        <ServerData />
      </Suspense>
    </div>
  );
}
