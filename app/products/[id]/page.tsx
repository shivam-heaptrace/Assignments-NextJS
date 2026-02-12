export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

export const dynamicParams = false;

const Product = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;
  return (
    <>
      <h1>
        Product details {id} rendered at {new Date().toLocaleTimeString()}
      </h1>
    </>
  );
};

export default Product;
