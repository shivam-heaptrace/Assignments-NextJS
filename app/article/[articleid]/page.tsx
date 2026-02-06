import Link from "next/link";

export default async function Article({
  params,
  searchParams,
}: {
  params: Promise<{ articleid: string }>;
  searchParams: Promise<{ lang?: "en" | "es" | "fr" }>;
}) {
  const { articleid } = await params;
  const { lang = "en" } = await searchParams;
  return (
    <div>
      <h1>
        Reading article with articleID : {articleid}, in{" "}
        {lang === "es" ? "spanish" : lang === "fr" ? "french" : "english"}
      </h1>
    </div>
  );
}
