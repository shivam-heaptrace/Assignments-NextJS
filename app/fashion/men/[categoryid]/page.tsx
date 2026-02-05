export default async function MenCategory({
  params,
}: {
  params: Promise<{ categoryid: string }>;
}) {
  const categoryId = (await params).categoryid;
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "100px" }}>
        Mens {categoryId} is now available
      </h1>
    </div>
  );
}
