export default async function WomenCategory({
  params,
}: {
  params: Promise<{ categoryid: string }>;
}) {
  const categoryId = (await params).categoryid;
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "100px" }}>
        Women {categoryId} is now available
      </h1>
    </div>
  );
}
