let productList: { id: number; name: string }[] = [];

function getRandomInt(count: number) {
  return Math.floor(Math.random() * count);
}

async function fetchProductList() {
  return await new Promise<{ id: number; name: string }[]>(
    (resolve, reject) => {
      setTimeout(() => {
        const random = getRandomInt(2);
        random !== 1
          ? resolve([
              { id: 1, name: "Product A" },
              { id: 2, name: "Product B" },
              { id: 3, name: "Product C" },
            ])
          : reject(new Error("Error loading preview"));
      }, 800);
    },
  );
}

export default async function Home() {
  productList = await fetchProductList();

  return (
    <div
      style={{
        padding: "25px",
        gap: "20px",
        margin: "10px",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h2>Home Page</h2>
      {productList.length > 0 ? (
        <div className="parent">
          {productList.map((product) => (
            <div className="child" key={product.id}>
              <p style={{ textAlign: "center" }}>{product.name}</p>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p>No products in list</p>
        </div>
      )}
    </div>
  );
}
