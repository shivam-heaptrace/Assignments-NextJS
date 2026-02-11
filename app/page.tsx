import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h2>Home</h2>
      <ul>
        <li>
          <Link href="/ssg">SSG</Link>
        </li>
        <li>
          <Link href="/ssr">SSR</Link>
        </li>
        <li>
          <Link href="/suspense">Suspense</Link>
        </li>
        <li>
          <Link href="/csr">CSR</Link>
        </li>
      </ul>
    </div>
  );
}
