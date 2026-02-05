export default async function BlogCategory({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const categoryId = (await params).categoryId;
  return <h1>Blog category is {categoryId}</h1>;
}
