export default async function BlogArticle({
  params,
}: {
  params: Promise<{ categoryId: string; articleId: string }>;
}) {
  const { categoryId, articleId } = await params;
  return (
    <h1>
      Blog category is {categoryId} and article is {articleId}
    </h1>
  );
}
