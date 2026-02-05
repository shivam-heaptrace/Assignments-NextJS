export default async function Home() {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve("intentional delay");
    }, 2000);
  });

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "100px" }}>Home Page</h1>
    </div>
  );
}
