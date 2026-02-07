function getRandomInt(count: number) {
  return Math.floor(Math.random() * count);
}

async function fetchProductList() {
  return await new Promise<string>((resolve, reject) => {
    const num = getRandomInt(2);
    num == 1
      ? resolve("List fetched successfully")
      : reject(new Error("Error loading preview"));
  });
}

export default async function Article() {
  return (
    <p
      style={{
        textAlign: "center",
        fontWeight: "bolder",
        marginTop: "100px",
      }}
    >
      {await fetchProductList()}
    </p>
  );
}
